import math
import os
import random
import struct
import wave

SR = 44100
DURATION = 44

def envelope(t, attack=0.12, release=0.8):
    return min(1.0, t / attack) * min(1.0, max(0.0, (DURATION - t) / release))

def write_track(path, sfx=False):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    rng = random.Random(1642)
    # Original, royalty-free generated underscore: warm minor-key synth pad,
    # restrained pulse and soft transition accents. No sampled/commercial music.
    events = [3, 6, 9, 14, 19, 23, 28, 33, 37, 41]
    with wave.open(path, "wb") as out:
        out.setnchannels(2)
        out.setsampwidth(2)
        out.setframerate(SR)
        frames = bytearray()
        for n in range(SR * DURATION):
            t = n / SR
            fade = envelope(t)
            if sfx:
                value = 0.0
                for start in events:
                    x = t - start
                    if 0 <= x < 0.65:
                        value += math.sin(2 * math.pi * (95 + 260 * x) * x) * math.exp(-7 * x) * 0.11
                        value += math.sin(2 * math.pi * 42 * x) * math.exp(-12 * x) * 0.07
            else:
                # D minor / F major color, slow chord-like layers and a soft pulse.
                chord = (0, 3.5, 7, 10.5)
                value = 0.0
                for i, semitones in enumerate(chord):
                    freq = 110 * (2 ** (semitones / 12))
                    value += math.sin(2 * math.pi * freq * t + i * 0.35) * (0.14 / (i + 1))
                pulse = (0.5 + 0.5 * math.sin(2 * math.pi * 1.5 * t)) ** 5
                value += math.sin(2 * math.pi * 55 * t) * pulse * 0.10
                # Sparse high notes give the timeline a gentle forward motion.
                note = math.sin(2 * math.pi * 440 * t) * (0.018 if int(t * 2) % 8 == 0 else 0)
                value += note
                value *= 0.42
            sample = int(max(-1.0, min(1.0, value * fade)) * 32767)
            frames.extend(struct.pack("<hh", sample, sample))
        out.writeframes(frames)

if __name__ == "__main__":
    write_track("public/ambient.wav")
    write_track("public/sfx.wav", sfx=True)
