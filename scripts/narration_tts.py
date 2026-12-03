# Records each narrator line with a free Microsoft Edge neural voice
# (edge-tts). Only lines without an mp3 yet are recorded.
import asyncio, json, os, sys
import edge_tts

DIR = "public/narration"
todo = json.load(open("narration-todo.json"))
voice = todo["voice"]
lines = [l for l in todo["lines"] if not os.path.exists(f"{DIR}/{l['key']}.mp3")]
print(f"{len(lines)} lines to record with {voice['name']}")
sem = asyncio.Semaphore(6)
failed = []

async def record(line):
    async with sem:
        for name in (voice["name"], voice["name"], voice["fallback"]):
            try:
                path = f"{DIR}/{line['key']}.mp3"
                await edge_tts.Communicate(line["text"], name, rate=voice["rate"], pitch=voice["pitch"]).save(path)
                if os.path.getsize(path) > 1000:
                    return
            except Exception as e:  # try again, then the fallback voice
                print("retry", line["key"], e)
                await asyncio.sleep(2)
        if os.path.exists(f"{DIR}/{line['key']}.mp3"):
            os.remove(f"{DIR}/{line['key']}.mp3")
        failed.append(line["key"])

async def main():
    await asyncio.gather(*(record(l) for l in lines))
    print(f"done, {len(failed)} failed")

asyncio.run(main())
