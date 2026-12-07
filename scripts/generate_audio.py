import asyncio, math, os, struct, wave
from edge_tts import Communicate

SCRIPT = """Here are six science-backed facts about women. One small study found around forty to fifty percent more cells in the olfactory bulbs of its female participants, though that does not mean everyone has a stronger sense of smell. In one large heart-rate dataset, women's average resting pulse was a few beats higher. Some people, often women, may have a fourth cone type involved in colour vision. Women tend to feel colder in cool environments, on average. Their immune responses can be stronger, but that can also raise autoimmune risk. And globally, women live about five years longer than men. Biology is complicated, and averages never describe everyone."""

async def main():
    os.makedirs("public", exist_ok=True)
    await Communicate(SCRIPT, "en-US-GuyNeural", rate="-4%").save("public/voiceover.mp3")
    sr, seconds = 44100, 45
    # Warm, low-volume ambient synth bed.
    with wave.open("public/ambient.wav", "wb") as out:
        out.setnchannels(1); out.setsampwidth(2); out.setframerate(sr)
        frames = bytearray()
        for n in range(sr*seconds):
            t=n/sr; fade=min(1.0,t/2,(seconds-t)/2)
            tone=math.sin(2*math.pi*110*t)*.23+math.sin(2*math.pi*164.81*t)*.12+math.sin(2*math.pi*220*t)*.07
            frames.extend(struct.pack("<h",int(tone*fade*.10*32767)))
        out.writeframes(frames)
    # Gentle synthetic whoosh/pop cues timed to the six gallery transitions.
    events=[(5.45,"whoosh"),(6.0,"pop"),(11.45,"whoosh"),(12.0,"pop"),
            (17.45,"whoosh"),(18.0,"pop"),(24.45,"whoosh"),(25.0,"pop"),
            (32.45,"whoosh"),(33.0,"pop"),(38.45,"whoosh"),(39.0,"pop")]
    with wave.open("public/sfx.wav", "wb") as out:
        out.setnchannels(1); out.setsampwidth(2); out.setframerate(sr)
        frames=bytearray()
        for n in range(sr*seconds):
            t=n/sr; value=0.0
            for start,kind in events:
                x=t-start
                if x<0: continue
                if kind=="pop" and x<.20:
                    value += math.sin(2*math.pi*(720-900*x)*x)*math.exp(-24*x)*.22
                elif kind=="whoosh" and x<.52:
                    value += math.sin(2*math.pi*(180+900*x)*x)*math.exp(-6*x)*.10
            frames.extend(struct.pack("<h",int(max(-1,min(1,value))*32767)))
        out.writeframes(frames)

if __name__ == "__main__": asyncio.run(main())
