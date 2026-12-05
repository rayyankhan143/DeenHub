# Records each narrator line with a free Microsoft Edge neural voice
# (edge-tts). Only lines without an mp3 yet are recorded. Each recording is
# then made deeper and fuller with ffmpeg: the whole voice is lowered a little
# (`deepen`), the low end is warmed up, and the loudness is evened out.
import asyncio, json, os, subprocess, sys
import edge_tts

DIR = "public/narration"
todo = json.load(open("narration-todo.json"))
voice = todo["voice"]
lines = [l for l in todo["lines"] if not os.path.exists(f"{DIR}/{l['key']}.mp3")]
print(f"{len(lines)} lines to record with {voice['name']}")
sem = asyncio.Semaphore(6)
failed = []

def polish(path):
    d = voice.get("deepen") or 1
    fx = f"asetrate=24000*{d},aresample=24000,atempo={1 / d:.6f}," if d != 1 else ""
    fx += "equalizer=f=120:t=q:w=1:g=3,equalizer=f=3500:t=q:w=1.5:g=-1.5,loudnorm=I=-16:TP=-1.5:LRA=11"
    tmp = path + ".tmp.mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", path, "-af", fx, "-ar", "24000", "-ac", "1",
                    "-c:a", "libmp3lame", "-b:a", "64k", tmp], check=True)
    os.replace(tmp, path)

async def record(line):
    async with sem:
        for name in (voice["name"], voice["name"], voice["fallback"]):
            try:
                path = f"{DIR}/{line['key']}.mp3"
                await edge_tts.Communicate(line["text"], name, rate=voice["rate"], pitch=voice["pitch"]).save(path)
                if os.path.getsize(path) > 1000:
                    await asyncio.to_thread(polish, path)
                    return
            except Exception as e:  # try again, then the fallback voice
                print("retry", line["key"], e)
                await asyncio.sleep(2)
        if os.path.exists(f"{DIR}/{line['key']}.mp3"):
            os.remove(f"{DIR}/{line['key']}.mp3")
        failed.append(line["key"])

async def main():
    # Stop early if the voice service refuses us, instead of retrying every line.
    if lines:
        await record(lines[0])
        if failed:
            sys.exit("The voice service refused the first line; nothing recorded.")
    await asyncio.gather(*(record(l) for l in lines[1:]))
    print(f"done, {len(failed)} failed")

asyncio.run(main())
