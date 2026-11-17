"""Offline integration checks: no real credentials and no paid API calls."""
import contextlib
import io
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
import urllib.error
import wave

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import gnani_tts
import kitcore
import voice


def wav_bytes():
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as out:
        out.setnchannels(1)
        out.setsampwidth(2)
        out.setframerate(48000)
        out.writeframes(b'\0\0' * 4800)
    return buf.getvalue()


class Reply(io.BytesIO):
    status = 200


class GnaniTests(unittest.TestCase):
    def test_env_file_is_literal_and_existing_environment_wins(self):
        with tempfile.TemporaryDirectory() as folder, patch.dict(os.environ, {}, clear=True):
            env = Path(folder) / '.env'
            env.write_text('GNANI_API_KEY="sample-test-secret"\nIGNORED=foo # comment\nexport OTHER=literal$HOME\n', encoding='utf-8')
            kitcore.load_local_env(env)
            self.assertEqual(os.environ['GNANI_API_KEY'], 'sample-test-secret')
            self.assertEqual(os.environ['IGNORED'], 'foo')
            self.assertEqual(os.environ['OTHER'], 'literal$HOME')
            os.environ['GNANI_API_KEY'] = 'process-wins'
            kitcore.load_local_env(env)
            self.assertEqual(os.environ['GNANI_API_KEY'], 'process-wins')

    def test_complete_script_one_request_and_no_secret_in_metadata(self):
        text = 'Building technology takes years of research. ISRO licenses selected technologies to Indian businesses.'
        opts = {'gnani_voice': 'Harshad', 'gnani_model': 'timbre-v3.0', 'language': 'en'}
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / 'voice.wav'
            with patch.object(gnani_tts, 'api_key', return_value='test-credential'), \
                 patch.object(gnani_tts.urllib.request, 'urlopen', return_value=Reply(wav_bytes())) as request, \
                 contextlib.redirect_stdout(io.StringIO()):
                gnani_tts.synthesize(text, opts, output)
            self.assertEqual(request.call_count, 1)
            sent = request.call_args.args[0]
            self.assertEqual(json.loads(sent.data)['text'], text)
            self.assertEqual(json.loads(sent.data)['language'], 'en-IN')
            self.assertEqual(sent.get_header('X-api-key-id'), 'test-credential')
            self.assertEqual(sent.get_header('User-agent'), 'content-pipeline/1.0')
            meta = output.with_suffix('.gnani.json').read_text()
            self.assertNotIn('test-credential', meta)
            self.assertEqual(json.loads(meta)['voice'], 'Harshad')
            with patch.object(gnani_tts.urllib.request, 'urlopen') as repeated, contextlib.redirect_stdout(io.StringIO()):
                gnani_tts.synthesize(text, opts, output)
            repeated.assert_not_called()

    def test_changed_text_invalidates_cache(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(gnani_tts, 'api_key', return_value='test-key'), contextlib.redirect_stdout(io.StringIO()):
            output = Path(folder) / 'voice.wav'
            with patch.object(gnani_tts.urllib.request, 'urlopen', side_effect=lambda *a, **k: Reply(wav_bytes())) as request:
                gnani_tts.synthesize('One complete sentence.', {}, output)
                gnani_tts.synthesize('A different complete sentence.', {}, output)
            self.assertEqual(request.call_count, 2)

    def test_http_errors_never_echo_response_body_or_retry(self):
        err = urllib.error.HTTPError(gnani_tts.ENDPOINT, 401, 'bad key', {}, io.BytesIO(b'secret-in-response'))
        with tempfile.TemporaryDirectory() as folder, patch.object(gnani_tts, 'api_key', return_value='test-key'), \
             patch.object(gnani_tts.urllib.request, 'urlopen', side_effect=err) as request:
            with self.assertRaises(SystemExit) as raised:
                gnani_tts.synthesize('A full sentence.', {}, Path(folder) / 'voice.wav')
            self.assertNotIn('secret-in-response', str(raised.exception))
            self.assertNotIn('test-key', str(raised.exception))
            self.assertIn('401', str(raised.exception))
            self.assertEqual(request.call_count, 1)

    def test_non_audio_response_preserves_existing_take(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(gnani_tts, 'api_key', return_value='test-key'), \
             patch.object(gnani_tts.urllib.request, 'urlopen', return_value=Reply(b'{"message":"not audio"}')):
            output = Path(folder) / 'voice.wav'
            output.write_bytes(b'previous take')
            with self.assertRaises(SystemExit):
                gnani_tts.synthesize('A full sentence.', {}, output)
            self.assertEqual(output.read_bytes(), b'previous take')

    def test_model_voice_pair_checked_before_network(self):
        with self.assertRaises(SystemExit), patch.object(gnani_tts.urllib.request, 'urlopen') as request:
            gnani_tts.request_payload('A sentence.', {'gnani_voice': 'Nalini', 'gnani_model': 'timbre-v3.0'})
        request.assert_not_called()

    def test_streaming_wav_header_is_normalized_without_changing_samples(self):
        original = wav_bytes()
        streamed = original[:4] + b'\xff' * 4 + original[8:40] + b'\xff' * 4 + original[44:]
        with tempfile.TemporaryDirectory() as folder, patch.object(gnani_tts, 'api_key', return_value='test-key'), \
             patch.object(gnani_tts.urllib.request, 'urlopen', return_value=Reply(streamed)), contextlib.redirect_stdout(io.StringIO()):
            output = Path(folder) / 'voice.wav'
            gnani_tts.synthesize('A full sentence.', {}, output)
            with wave.open(str(output), 'rb') as actual:
                self.assertEqual(actual.getnframes(), 4800)
                self.assertEqual(actual.readframes(4800), original[44:])

    def test_truncated_finite_wav_is_rejected(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(gnani_tts, 'api_key', return_value='test-key'), \
             patch.object(gnani_tts.urllib.request, 'urlopen', return_value=Reply(wav_bytes()[:-100])):
            with self.assertRaises(SystemExit):
                gnani_tts.synthesize('A full sentence.', {}, Path(folder) / 'voice.wav')

    def test_gnani_preserves_speed_and_pauses_legacy_keeps_its_defaults(self):
        with patch.object(kitcore, 'saved_settings', return_value={}), patch.object(kitcore, 'reel_settings', return_value={}):
            opts = kitcore.voice_settings('.')
        self.assertEqual(opts['provider'], 'gnani')
        self.assertEqual(opts['speed'], 1.0)
        self.assertFalse(opts['cut_silence'])
        with patch.object(kitcore, 'saved_settings', return_value={}), patch.object(kitcore, 'reel_settings', return_value={'voice': {'provider': 'elevenlabs'}}):
            legacy = kitcore.voice_settings('.')
        self.assertEqual(legacy['speed'], 1.15)
        self.assertTrue(legacy.get('cut_silence', True))

    def test_no_cut_does_not_detect_or_remove_internal_pauses(self):
        with patch.object(voice, 'media_length', return_value=7), patch.object(voice, 'silences') as detector:
            result = voice.Cut(Path('take.mp3'), [['one', .1, 1], ['two', 5, 6]], .28, False, 1)
        detector.assert_not_called()
        self.assertEqual(len(result.spans), 1)
        self.assertAlmostEqual(result.final_time(5) - result.final_time(1), 4)

    def test_gnani_preserves_audio_edges_even_if_asr_ends_early(self):
        with patch.object(voice, 'media_length', return_value=7):
            result = voice.Cut(Path('take.mp3'), [['word', 1, 5]], .28, False, 1, trim_edges=False)
        self.assertEqual(result.spans, [(0.0, 7)])

    def test_acronym_alignment_keeps_original_script_words(self):
        aligned, report = gnani_tts.align_to_script('BHEL received ISRO technology.',
            [['B',0,.1],['H',.1,.2],['E',.2,.3],['L',.3,.4],['received',.5,1],['ISRO',1.1,1.5],['technology',1.6,2]])
        self.assertEqual([w[0] for w in aligned], ['BHEL','received','ISRO','technology.'])
        self.assertEqual(aligned[0], ['BHEL',0,.4])
        self.assertEqual(report['matched_character_fraction'], 1)

    def test_unrelated_transcript_is_rejected_instead_of_fake_word_times(self):
        with self.assertRaises(SystemExit):
            gnani_tts.align_to_script('ISRO licenses technology to Indian businesses.', [['unrelated',0,1]])


if __name__ == '__main__':
    unittest.main()
