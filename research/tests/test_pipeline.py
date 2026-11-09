import io, json, tempfile, unittest
from pathlib import Path
from unittest.mock import patch
import cli
from src.brief import build_brief, handoff
from src.models import TranscriptResult, CommentFetchResult
from src.tools.analysis_tools import calculate_outliers, build_ideation_payload
from src.tools.instagram_tools import ig_fetch_profile_reels, _instaloader_reel_count
from src.utils import compute_hours_since_published

class PipelineTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(); self.root = Path(self.tmp.name)
        from config import settings
        self.patcher = patch.object(settings, 'DATA_DIR', self.root); self.patcher.start()
        self.addCleanup(self.patcher.stop); self.addCleanup(self.tmp.cleanup)
    def raw(self, data, name='case_raw.json'):
        p=self.root/name; p.write_text(json.dumps(data),encoding='utf-8'); return str(p)
    def videos(self):
        return [dict(platform='youtube',video_id=str(i),url=f'https://youtube.com/watch?v={i}',channel_id='creator',title='title',view_count=v) for i,v in enumerate([100,100,1000])]
    def test_missing_date_and_baselines(self):
        item=calculate_outliers(self.raw(self.videos())).top_outliers[0]
        self.assertEqual(item.metrics.creator_outlier_ratio,10); self.assertIsNone(item.metrics.velocity_score); self.assertIsNone(compute_hours_since_published(None))
        unknown=[dict(platform='youtube',video_id=str(i),url=f'https://example.com/{i}',view_count=v) for i,v in enumerate([1,1000])]
        self.assertEqual(calculate_outliers(self.raw(unknown)).unscored_count,2)
    def test_missing_views_are_unscored(self):
        data = self.videos() + [dict(platform='instagram', video_id='x', url='https://example.com/x', channel_follower_count=100, like_count=500, view_count=0)]
        result = calculate_outliers(self.raw(data))
        self.assertEqual(result.unscored_count, 1)
        self.assertEqual(len(result.top_outliers), 1)
    def test_instagram_metric_sources_are_not_combined(self):
        data = [dict(platform='instagram', video_id=str(i), url=f'https://example.com/{i}', channel_id='one', view_count=n, raw_metadata={'instagram_count_source': source}) for i, (n, source) in enumerate([(100, 'video_play_count'), (100, 'video_play_count'), (1000, 'video_view_count')])]
        result = calculate_outliers(self.raw(data))
        self.assertEqual(result.unscored_count, 3)
        self.assertEqual(result.outliers_found, 0)
    def test_reddit_data_is_not_video_data(self):
        self.assertEqual(calculate_outliers(self.raw([{'post_id':'x','title':'Post'}])).status,'error')
    @patch('src.tools.analysis_tools.yt_get_top_comments')
    @patch('src.tools.analysis_tools.yt_get_video_transcript')
    def test_transcript_failure_is_partial_and_not_hook(self,tx,comments):
        tx.return_value=TranscriptResult(status='error',video_id_or_url='2',engine_used='test',error_message='blocked')
        comments.return_value=CommentFetchResult(status='error',video_id='2',method_used='test',error_message='blocked')
        result=calculate_outliers(self.raw(self.videos())); payload=build_ideation_payload(result.outliers_filepath)
        self.assertEqual(payload.status,'partial'); self.assertEqual(payload.enriched_outliers[0].hook_first_15_sec,'')
        self.assertEqual(payload.enriched_outliers[0].hook_source,'unavailable'); self.assertIn('title',payload.enriched_outliers[0].metadata_fallback)
    def test_cli_error_exit(self):
        with patch('cli._emit_json'): self.assertEqual(cli.main(['analysis','calculate-outliers','-f',str(self.root/'missing')]),1)
    def test_windows_console_unicode(self):
        buffer=io.BytesIO(); stream=io.TextIOWrapper(buffer,encoding='cp1252')
        with patch('sys.stdout',stream): cli._emit_json({'caption':'\U0001f389'})
        self.assertEqual(json.loads(buffer.getvalue().decode('ascii'))['caption'],'\U0001f389')
    def test_instaloader_uses_reel_plays_before_views_and_keeps_source(self):
        from types import SimpleNamespace
        self.assertEqual(_instaloader_reel_count(SimpleNamespace(video_play_count=1200, video_view_count=800)), (1200, 'video_play_count'))
        self.assertEqual(_instaloader_reel_count(SimpleNamespace(video_play_count=None, video_view_count=800)), (800, 'video_view_count'))
        self.assertEqual(_instaloader_reel_count(SimpleNamespace(video_play_count=None, video_view_count=None)), (0, 'unavailable'))
        self.assertEqual(_instaloader_reel_count(SimpleNamespace(video_play_count=0, video_view_count=800)), (0, 'video_play_count'))
    @patch("src.tools.instagram_tools.settings.APIFY_TOKEN", "test-token")
    @patch("src.tools.instagram_tools.requests.post")
    def test_apify_collection_keeps_distinct_count_sources_and_limits_run(self, post):
        post.return_value.status_code = 201
        post.return_value.json.return_value = [
            {"shortCode": "play123", "ownerUsername": "creator", "productType": "clips",
             "videoPlayCount": 10977, "videoViewCount": 4073, "likesCount": 286,
             "timestamp": "2026-05-04T21:05:19.000Z", "videoDuration": 51.151},
            {"shortCode": "view123", "ownerUsername": "creator", "videoViewCount": 45600,
             "likesCount": -1},
            {"shortCode": "missing123", "ownerUsername": "creator"},
            {"error": "not-found"},
        ]
        result = ig_fetch_profile_reels("@creator", max_count=5, method="apify")
        self.assertEqual(result.status, "partial")
        self.assertEqual(result.total_fetched, 3)
        saved = json.loads(Path(result.raw_data_filepath).read_text(encoding="utf-8"))
        self.assertEqual(saved[0]["view_count"], 10977)
        self.assertEqual(saved[0]["raw_metadata"]["reported_view_count"], 4073)
        self.assertEqual(saved[1]["raw_metadata"]["instagram_count_source"], "apify.videoViewCount")
        self.assertIsNone(saved[1]["play_count"])
        self.assertEqual(saved[1]["like_count"], 0)
        self.assertEqual(saved[2]["raw_metadata"]["instagram_count_source"], "unavailable")
        self.assertEqual(post.call_count, 1)
        self.assertEqual(post.call_args.kwargs["json"]["username"], ["creator"])
        self.assertEqual(post.call_args.kwargs["params"]["maxTotalChargeUsd"], "0.25")
        self.assertEqual(post.call_args.kwargs["params"]["maxItems"], 5)

    @patch("src.tools.instagram_tools.settings.APIFY_TOKEN", None)
    @patch("src.tools.instagram_tools.requests.post")
    def test_apify_without_token_does_not_send_request(self, post):
        result = ig_fetch_profile_reels("creator", max_count=5, method="apify")
        self.assertEqual(result.status, "error")
        self.assertIn("APIFY_TOKEN is missing", result.warnings[0])
        post.assert_not_called()

    def test_instagram_failure_does_not_try_other_methods(self):
        with patch('src.tools.instagram_tools._fetch_reels_via_instaloader',side_effect=RuntimeError('login required')) as first, patch('src.tools.instagram_tools._fetch_reels_via_instagrapi') as second:
            self.assertEqual(ig_fetch_profile_reels('someone').status,'error'); first.assert_called_once(); second.assert_not_called()
    def test_brief_validation_and_selected_handoff(self):
        analysis=calculate_outliers(self.raw(self.videos())); payload=build_ideation_payload(analysis.outliers_filepath,auto_enrich=False)
        idea={'idea_id':'one','title':'Title','angle':'Angle','hook':'Hook','outline':['Beat'],'source_urls':['https://youtube.com/watch?v=2']}
        result=build_brief('Topic',[payload.payload_filepath],self.raw([idea],'ideas.json'))
        output=handoff(result['brief_filepath'],'one',str(self.root)); self.assertEqual(json.loads(Path(output['handoff_filepath']).read_text(encoding='utf-8'))['selected_idea']['idea_id'],'one')
        with self.assertRaises(FileExistsError): handoff(result['brief_filepath'],'one',str(self.root))
        idea['source_urls']=['https://example.com/not-evidence']
        with self.assertRaises(ValueError): build_brief('Topic',[payload.payload_filepath],self.raw([idea],'bad.json'))
if __name__ == '__main__': unittest.main()
