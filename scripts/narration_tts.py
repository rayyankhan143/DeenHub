# Records each narrator line with a free Microsoft Edge neural voice
# (edge-tts). Only lines without an mp3 yet are recorded. A line is recorded
# in pieces (split at full stops, colons and quotes) and joined with real
# silences in between, so the narrator always stops at the punctuation instead
# of rushing through it (edge-tts can't take SSML pauses). Each recording is
# then made deeper and fuller with ffmpeg: the whole voice is lowered a little
# (`deepen`), the low end is warmed up, and the loudness is evened out.
import asyncio, json, os, re, subprocess, sys, tempfile
import edge_tts

# The Surprise videos reuse this script: TODO and DIR point it at their own list.
DIR = os.environ.get("DIR", "public/narration")
todo = json.load(open(os.environ.get("TODO", "narration-todo.json")))
voice = todo["voice"]
lines = [l for l in todo["lines"] if not os.path.exists(f"{DIR}/{l['key']}.mp3")]
print(f"{len(lines)} lines to record with {voice['name']}")
sem = asyncio.Semaphore(6)
failed = []

def polish(path, deepen=True):
    d = (voice.get("deepen") or 1) if deepen else 1
    fx = f"asetrate=24000*{d},aresample=24000,atempo={1 / d:.6f}," if d != 1 else ""
    fx += "equalizer=f=120:t=q:w=1:g=3,equalizer=f=3500:t=q:w=1.5:g=-1.5,loudnorm=I=-16:TP=-1.5:LRA=11"
    tmp = path + ".tmp.mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", path, "-af", fx, "-ar", "24000", "-ac", "1",
                    "-c:a", "libmp3lame", "-b:a", "64k", tmp], check=True)
    os.replace(tmp, path)

# Silence after each kind of break, in milliseconds.
PAUSE = {".": 520, "!": 520, "?": 560, ":": 380, ";": 360, '"': 260, "—": 300}

# The salawat after the Prophet's name (ﷺ) is said in Arabic by an Arabic voice.
SALLA = ("صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", "ar-SA-HamedNeural", "-8%", "-4Hz")
# Short Arabic phrases come marked as {AR:<Arabic text>} (ARABIC_PHRASES in
# src/stories/script.js) and are said by the same Arabic voice.
MARK = re.compile(r'("|\{SAW\}|\{AR:[^}]*\})')

def pieces(text):
    """[(words, pause_after_ms)]: split at sentence ends, colons/semicolons and quotes."""
    out = []
    for part in MARK.split(text):
        if part == "{SAW}" or part.startswith("{AR:"):
            if out: out[-1][1] = max(out[-1][1], 140)
            out.append([part, 160])
            continue
        if part == '"':
            if out: out[-1][1] = max(out[-1][1], PAUSE['"'])
            continue
        for bit in re.split(r"(?<=[.!?;:—])\s+", part):
            bit = bit.strip(" ,")
            if not re.search(r"[A-Za-z0-9]", bit):
                # a full stop or comma right after an Arabic piece: keep its pause
                if out and bit: out[-1][1] = max(out[-1][1], PAUSE.get(bit[-1], 0))
                continue
            end = bit.rstrip()[-1]
            out.append([bit, PAUSE.get(end, 0)])
    if out: out[-1][1] = 0
    return out or [[text, 0]]

TRIM = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"

async def say(words, name, path):
    if words == "{SAW}" or words.startswith("{AR:"):
        arabic = SALLA[0] if words == "{SAW}" else words[4:-1]
        await edge_tts.Communicate(arabic, SALLA[1], rate=SALLA[2], pitch=SALLA[3]).save(path)
    else:
        await edge_tts.Communicate(words, name, rate=voice["rate"], pitch=voice["pitch"]).save(path)
    if os.path.getsize(path) < 800:
        raise RuntimeError("empty recording")

def join(parts, path):
    """Trim each piece, put the pauses between them, write one mp3."""
    with tempfile.TemporaryDirectory() as d:
        listing = []
        for i, (mp3, ms) in enumerate(parts):
            wav = f"{d}/{i}.wav"
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", mp3, "-af", TRIM, "-ar", "24000", "-ac", "1", wav], check=True)
            listing.append(wav)
            if ms:
                sil = f"{d}/{i}s.wav"
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", f"{ms / 1000:.3f}", sil], check=True)
                listing.append(sil)
        with open(f"{d}/list.txt", "w") as f:
            f.writelines(f"file '{w}'\n" for w in listing)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{d}/list.txt",
                        "-c:a", "libmp3lame", "-b:a", "96k", path], check=True)

async def record_arabic(line):
    """Exact Arabic text (hadith or du'a), said whole by an Arabic voice."""
    path = f"{DIR}/{line['key']}.mp3"
    for _ in range(3):
        try:
            await edge_tts.Communicate(line["text"], SALLA[1], rate=SALLA[2], pitch=SALLA[3]).save(path)
            if os.path.getsize(path) < 800:
                raise RuntimeError("empty recording")
            await asyncio.to_thread(polish, path, False)
            return
        except Exception as e:
            print("retry", line["key"], e)
            await asyncio.sleep(2)
    if os.path.exists(path):
        os.remove(path)
    failed.append(line["key"])

async def record(line):
    if line.get("ar"):
        async with sem:
            return await record_arabic(line)
    async with sem:
        for name in (voice["name"], voice["name"], voice["fallback"]):
            try:
                path = f"{DIR}/{line['key']}.mp3"
                with tempfile.TemporaryDirectory() as d:
                    parts = []
                    for i, (words, ms) in enumerate(pieces(line["text"])):
                        await say(words, name, f"{d}/{i}.mp3")
                        parts.append((f"{d}/{i}.mp3", ms))
                    await asyncio.to_thread(join, parts, path)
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
