"""Inspect the studio exports; never renders or substitutes a release."""
from pathlib import Path
import json
import subprocess
import sys
import numpy as np

HERE = Path(__file__).resolve().parent
REELS = HERE.parent


def run(args):
    return subprocess.run(args, check=True, capture_output=True).stdout


def verify(part, version=None):
    project = REELS / f'kharch-ai-part-{part}'
    output = project / 'out' / f'v{version}' if version else project / 'out'
    name = f'kharch-ai-part-{part}-v{version}.mp4' if version else f'kharch-ai-part-{part}.mp4'
    video = output / name
    data = json.loads(run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(video)]))
    visual = next(s for s in data['streams'] if s['codec_type'] == 'video')
    audio = next(s for s in data['streams'] if s['codec_type'] == 'audio')
    assert (visual['width'], visual['height'], visual['codec_name'], visual['avg_frame_rate']) == (1080,1920,'h264','30/1')
    assert audio['codec_name'] == 'aac'
    assert 30 <= float(data['format']['duration']) <= 40
    frames = run(['ffmpeg','-v','error','-i',str(video),'-frames:v','31','-vf','scale=120:212','-pix_fmt','gray','-f','rawvideo','pipe:1'])
    frames = np.frombuffer(frames,dtype=np.uint8).reshape(-1,212,120).astype(float)
    mean_differences = np.abs(frames[:30] - frames[0]).mean(axis=(1,2))
    assert float(mean_differences.max()) < 1.0
    waveform = run(['ffmpeg','-v','error','-i',str(video),'-t','1','-ac','1','-ar','48000','-f','f32le','pipe:1'])
    waveform = np.frombuffer(waveform,dtype='<f4')
    silent_peak = float(np.abs(waveform[:45600]).max(initial=0))
    hold_peak = float(np.abs(waveform).max(initial=0))
    assert silent_peak < .0001
    for moment,label in [(0,'opening'),(float(data['format']['duration'])/2,'middle'),(float(data['format']['duration'])-.5,'ending')]:
        file = project/'stills'/(f'release-v{version}-{label}.jpg' if version else f'release-{label}.jpg')
        run(['ffmpeg','-v','error','-y','-ss',str(moment),'-i',str(video),'-frames:v','1',str(file)])
    report = {
        'part':part,
        'file':str(video),
        'seconds':float(data['format']['duration']),
        'resolution':'1080x1920',
        'fps':30,
        'video':'h264',
        'audio':'aac',
        'opening_hold_frames':30,
        'first_30_frames_max_mean_pixel_difference':round(float(mean_differences.max()),6),
        'first_0_95_seconds_audio_peak':silent_peak,
        'first_second_audio_peak':hold_peak,
    }
    (output/'release-verification.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
    return report


if __name__ == '__main__':
    version = int(sys.argv[1]) if len(sys.argv)>1 else None
    reports = [verify(1,version),verify(2,version)]
    output = HERE/f'v{version}' if version else HERE
    output.mkdir(parents=True,exist_ok=True)
    (output/'release-verification.json').write_text(json.dumps(reports,indent=2),encoding='utf-8')
    print(json.dumps(reports,indent=2))
