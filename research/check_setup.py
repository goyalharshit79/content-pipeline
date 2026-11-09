"""Safe local readiness check; --network makes small public HTTP checks."""
import argparse
import importlib
import importlib.util
import json
import shutil
import sys
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('--network', action='store_true')
args = parser.parse_args()
modules = ['pydantic', 'dotenv', 'requests', 'yt_dlp', 'youtube_transcript_api', 'instaloader', 'instagrapi', 'faster_whisper', 'mcp']
checks = {name: bool(importlib.util.find_spec(name)) for name in modules}
checks['ffmpeg'] = bool(shutil.which('ffmpeg'))
checks['venv'] = sys.prefix != sys.base_prefix
checks['env_file'] = Path('.env').exists()
checks['instagram_session_present'] = any(p.is_file() and p.name != '.gitkeep' for p in Path('workspace/sessions').glob('*'))
if checks['mcp']:
    try:
        importlib.import_module('mcp_server')
        checks['mcp_import'] = True
    except Exception as exc:
        checks['mcp_import'] = False
        checks['mcp_error'] = f'{type(exc).__name__}: {exc}'
if args.network and checks['requests']:
    import requests
    for service, url in [('youtube', 'https://www.youtube.com/'), ('instagram', 'https://www.instagram.com/')]:
        try:
            response = requests.get(url, timeout=15, headers={'User-Agent': 'Mozilla/5.0'})
            checks[service + '_http'] = response.status_code
        except requests.RequestException as exc:
            checks[service + '_http'] = type(exc).__name__
print(json.dumps(checks, indent=2))
if not all(checks[name] for name in ['pydantic', 'dotenv', 'requests', 'yt_dlp', 'youtube_transcript_api', 'instaloader', 'mcp', 'ffmpeg']):
    sys.exit(1)
