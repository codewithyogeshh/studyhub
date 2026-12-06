#!/usr/bin/env python3
"""Generate the notification sound that ships in the Android app.

Android 8+ takes the notification sound from the notification *channel*, so the
app needs a real sound file inside `res/raw`. This writes a short, clean
three-note chime: C6 -> D6 -> G6, with fade in/out so it never clicks.

Usage: python3 scripts/make-notification-sound.py <output.wav>
"""
import math
import struct
import sys
import wave
from pathlib import Path

RATE = 44100
NOTES = [(1046.5, 0.16), (1174.7, 0.16), (1568.0, 0.34)]  # Hz, seconds
VOLUME = 0.5


def tone(freq: float, dur: float) -> bytes:
    frames = bytearray()
    total = int(RATE * dur)
    for i in range(total):
        t = i / RATE
        attack = min(1.0, t / 0.006)
        release = min(1.0, (dur - t) / 0.02)
        envelope = attack * max(0.0, release) * math.exp(-7.0 * t)
        sample = VOLUME * envelope * math.sin(2 * math.pi * freq * t)
        frames += struct.pack('<h', int(max(-1.0, min(1.0, sample)) * 32767))
    return bytes(frames)


def main() -> None:
    if len(sys.argv) < 2:
        print('usage: make-notification-sound.py <output.wav>', file=sys.stderr)
        raise SystemExit(1)
    out = Path(sys.argv[1])
    out.parent.mkdir(parents=True, exist_ok=True)
    data = b''.join(tone(freq, dur) for freq, dur in NOTES)
    with wave.open(str(out), 'wb') as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(RATE)
        wav.writeframes(data)
    print(f'wrote {out} ({out.stat().st_size} bytes, {len(data) / 2 / RATE:.2f}s)')


if __name__ == '__main__':
    main()
