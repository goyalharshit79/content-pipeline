"""Gnani Timbre REST adapter. Credentials come only from the environment/.env.

Full text is one synthesis request. Caption layout never determines speech chunks.
Official contract: https://docs.gnani.ai/api/TTS/tts-inference
"""
import hashlib
import difflib
import io
import json
import math
import urllib.error
import urllib.request
import wave
from pathlib import Path

from kitcore import api_key, fail

ENDPOINT = 'https://api.vachana.ai/api/v1/tts/inference'
MODEL_VOICES = {
    'timbre-v3.0': {
        'Avinash', 'Shivani', 'Lakshmi', 'Kalpana', 'Shubham', 'Prakash',
        'Devansh', 'Yashraj', 'Chetana', 'Vasudha', 'Riyaa', 'Tarika', 'Harshad',
    },
    'timbre-v2.5': {
        'Ambuja', 'Asmita', 'Bhavna', 'Brinda', 'Chitra', 'Deepak', 'Devika',
        'Dhruva', 'Falak', 'Girish', 'Hemraj', 'Ishaan', 'Jalaj', 'Jwala',
        'Kaveri', 'Kavin', 'Kirra', 'Lavanya', 'Lehara', 'Mehuli', 'Nalini',
        'Noopur', 'Omkar', 'Poorvi', 'Pranav', 'Reshma', 'Riyaan', 'Roopesh',
        'Saanvi', 'Shlok', 'Suhana', 'Trisha', 'Trupti', 'Urmila', 'Varuni',
        'Vedika', 'Veera', 'Vikrant', 'Yashvi', 'Yukti', 'Zahira', 'Zayan',
    },
}
LANGUAGES = {'auto', 'en-IN', 'hi-IN', 'hi-en', 'ta-IN', 'te-IN', 'kn-IN',
             'ml-IN', 'mr-IN', 'pa-IN', 'bn-IN', 'gu-IN'}


def request_payload(text, opts):
    model = opts.get('gnani_model', 'timbre-v3.0')
    voice = opts.get('gnani_voice', 'Harshad')
    language = opts.get('language') or 'en-IN'
    if language not in LANGUAGES:
        language = next((lang for lang in sorted(LANGUAGES)
                         if lang.startswith(language.lower() + '-')), language)
    speed = opts.get('gnani_speed', 1.0)
    speed = {'slow': 0.85, 'medium': 1.0, 'fast': 1.15}.get(speed, speed)
    try:
        speed = float(speed)
    except (TypeError, ValueError):
        fail('gnani', 'gnani_speed must be a number from 0.85 to 1.15')
    if not math.isfinite(speed) or not 0.85 <= speed <= 1.15:
        fail('gnani', 'gnani_speed must be between 0.85 and 1.15')
    if model not in MODEL_VOICES:
        fail('gnani', 'choose gnani_model timbre-v2.5 or timbre-v3.0')
    if voice not in MODEL_VOICES[model]:
        fail('gnani', f'voice {voice!r} does not belong to {model}; see the Gnani voice catalog')
    if language not in LANGUAGES:
        fail('gnani', f'unsupported language {language!r}; use a locale such as en-IN')
    if not text.strip():
        fail('gnani', 'the script is empty')
    return {
        'text': text,
        'voice': voice,
        'model': model,
        'language': language,
        'speed': speed,
        'audio_config': {
            'sample_rate': 48000, 'num_channels': 1, 'sample_width': 2,
            'encoding': 'linear_pcm', 'container': 'wav',
        },
    }


def safe_http_failure(code):
    # Never echo an untrusted response body: it may include headers or credentials.
    messages = {
        400: 'request rejected; check the model, voice, language and text length',
        401: 'authentication refused; check GNANI_API_KEY in the workspace .env',
        402: 'insufficient Gnani credits',
        403: 'request refused by the API gateway or account; check TTS access and request headers',
        429: 'another request is active or the account rate limit was reached',
        500: 'provider error; the request has not been retried automatically',
        503: 'service unavailable; the request has not been retried automatically',
    }
    fail('gnani', f'HTTP {code}: {messages.get(code, "request failed; check the Gnani dashboard")}')


def synthesize(text, opts, output):
    """Persist validated audio plus non-secret metadata; reuse an identical request.

    Cache is verified against both request identity and audio content. A failed
    connection is never retried automatically, which avoids duplicate credit use.
    """
    payload = request_payload(text, opts)
    output = Path(output)
    metadata = output.with_suffix('.gnani.json')
    fingerprint = hashlib.sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest()
    try:
        previous = json.loads(metadata.read_text(encoding='utf-8'))
        if (previous.get('request_sha256') == fingerprint and output.is_file()
                and previous.get('audio_sha256') == hashlib.sha256(output.read_bytes()).hexdigest()):
            print('gnani: using cached complete narration (no API request)')
            return output
    except (OSError, ValueError, TypeError, AttributeError):
        pass
    key = api_key('gnani', 'gnani')
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode('utf-8'),
        headers={'Content-Type': 'application/json', 'X-API-Key-ID': key,
                 'User-Agent': 'content-pipeline/1.0', 'Accept': 'audio/wav, application/json'},
        method='POST',
    )
    try:
        with urllib.request.urlopen(req, timeout=300) as response:
            if response.status != 200:
                safe_http_failure(response.status)
            audio = response.read()
    except urllib.error.HTTPError as err:
        safe_http_failure(err.code)
    except (urllib.error.URLError, TimeoutError, OSError):
        fail('gnani', 'connection failed; no automatic retry. Check the dashboard before retrying.')
    try:
        with wave.open(io.BytesIO(audio), 'rb') as wav:
            frames, rate = wav.getnframes(), wav.getframerate()
            if frames <= 0 or rate != 48000 or wav.getnchannels() != 1 or wav.getsampwidth() != 2:
                raise ValueError('unexpected audio format')
            pcm = wav.readframes(frames)
            unknown_length = (audio[4:8] == b'\xff\xff\xff\xff'
                              and b'data\xff\xff\xff\xff' in audio[:256])
            if not pcm or len(pcm) % 2 or (len(pcm) != frames * 2 and not unknown_length):
                raise ValueError('truncated WAV')
            seconds = len(pcm) / (rate * 2)
            # Gnani may return RIFF/data lengths of 0xffffffff (streamed WAV).
            # Write an ordinary seekable header, preserving every PCM sample.
            if unknown_length:
                fixed = io.BytesIO()
                with wave.open(fixed, 'wb') as out:
                    out.setnchannels(1)
                    out.setsampwidth(2)
                    out.setframerate(rate)
                    out.writeframes(pcm)
                audio = fixed.getvalue()
    except (wave.Error, EOFError, ValueError):
        fail('gnani', 'response was not a complete 48 kHz mono PCM WAV; existing audio was preserved')
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_bytes(audio)
    metadata.write_text(json.dumps({
        'provider': 'gnani', 'endpoint': ENDPOINT, 'model': payload['model'],
        'voice': payload['voice'], 'language': payload['language'],
        'native_speed': payload['speed'], 'characters': len(text),
        'request_sha256': fingerprint, 'audio_sha256': hashlib.sha256(audio).hexdigest(),
        'seconds': seconds, 'synthesis_requests': 1,
    }, indent=2), encoding='utf-8')
    print(f'gnani: full narration received, {seconds:.2f} s; model {payload["model"]}, voice {payload["voice"]}')
    return output


def align_to_script(text, recognized):
    """Keep original captions while mapping ASR timing, including split acronyms.

    Character alignment joins 'B H E L' to 'BHEL'. Unmatched characters are
    interpolated between real ASR anchors; low transcript coverage is rejected.
    This changes captions/timing only, never the generated speech.
    """
    import re
    tokens = re.sub(r'<[^>]+>', '', text).split()
    canonical, spans = '', []
    for token in tokens:
        normalized = ''.join(c for c in token.casefold() if c.isalnum())
        begin = len(canonical)
        canonical += normalized
        spans.append((token, begin, len(canonical)))
    transcript, clock = '', []
    for token, start, end in recognized:
        normalized = ''.join(c for c in token.casefold() if c.isalnum())
        count = len(normalized)
        transcript += normalized
        clock.extend((start + (end-start)*i/count, start + (end-start)*(i+1)/count)
                     for i in range(count))
    if not canonical or not clock:
        fail('gnani', 'alignment has no speech anchors; the complete raw audio is preserved')
    mapping = {}
    matcher = difflib.SequenceMatcher(None, canonical, transcript, autojunk=False)
    for a, b, count in matcher.get_matching_blocks():
        for offset in range(count):
            mapping[a+offset] = clock[b+offset]
    coverage = len(mapping) / len(canonical)
    if coverage < 0.75:
        fail('gnani', f'ASR matches only {coverage:.0%} of script characters; inspect raw audio before retiming')
    known = sorted(mapping)
    for pos in range(len(canonical)):
        if pos in mapping:
            continue
        import bisect
        index = bisect.bisect_left(known, pos)
        left = known[index-1] if index else None
        right = known[index] if index < len(known) else None
        start = mapping[left][1] if left is not None else 0.0
        end = mapping[right][0] if right is not None else recognized[-1][2]
        begin = left + 1 if left is not None else 0
        stop = right if right is not None else len(canonical)
        width = max(1, stop-begin)
        mapping[pos] = (start+(end-start)*(pos-begin)/width, start+(end-start)*(pos-begin+1)/width)
    aligned, last_end = [], 0.0
    for token, a, b in spans:
        if a == b:
            continue
        start = max(last_end, mapping[a][0])
        end = max(start, mapping[b-1][1])
        aligned.append([token, start, end])
        last_end = end
    return aligned, {'matched_character_fraction': round(coverage, 4),
                     'interpolated_characters': len(canonical)-len(known),
                     'script_words': len(aligned), 'recognized_words': len(recognized)}
