"""Records the podcast episodes from the scripts in src/content/acca/papers and src/content/exams/papers.

Uses Kokoro, an open (Apache 2.0) text-to-speech model that runs on this computer; no text
is sent anywhere. Setup, once, in a virtual environment:
  pip install kokoro-onnx soundfile   (and ffmpeg on the PATH)
  download kokoro-v1.0.onnx and voices-v1.0.bin from
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
Run:
  npx tsx scripts/acca/check.mts /tmp/episodes.json
  python scripts/acca/record.py /tmp/episodes.json <folder with the model> public/acca/audio
An episode is recorded again only when its script changed (see index.json). To use more cores,
start several at once with a share each as the last argument: 0/2 and 1/2.
"""
import fcntl, hashlib, json, os, re, subprocess, sys
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro

episodes_file, model_dir, out_dir = sys.argv[1:4]
share, shares = map(int, (sys.argv[4] if len(sys.argv) > 4 else "0/1").split("/"))
VOICE = {"A": "bf_emma", "B": "bm_george"}
RATE = 24000
VERSION = "1"  # change to record everything again

SAY = [
    (r"\$(\d[\d,]*(?:\.\d+)?)\s?(million|m|bn)?\b", lambda m: f"{m[1]} {'million ' if m[2] in ('million', 'm') else 'billion ' if m[2] else ''}dollars"),
    (r"£(\d[\d,]*(?:\.\d+)?)\s?(million|m|bn)?\b", lambda m: f"{m[1]} {'million ' if m[2] in ('million', 'm') else 'billion ' if m[2] else ''}pounds"),
    (r"(\d),(\d{3})", r"\1\2"), (r"(\d),(\d{3})", r"\1\2"),
    (r"%", " percent"), (r"\s−\s", " minus "), (r"−(\d)", r"minus \1"), (r"\s×\s", " times "), (r"\s÷\s", " divided by "),
    (r"\s=\s", " equals "), (r"\s\+\s", " plus "), (r"(\d) : 1", r"\1 to 1"), (r"(\d+)/(\d+)", r"\1 over \2"),
    (r"\bACCA\b", "A C C A"), (r"\bIFRS\b", "I F R S"), (r"\bIAS\b", "I A S"), (r"\bISAs?\b", "I S A"), (r"\bWACC\b", "wack"),
    (r"\bITIL\b", "eye till"), (r"\bCISA\b", "seesa"), (r"\bFATF\b", "fat F"), (r"\bRACI\b", "racy"), (r"\bSaaS\b", "sass"), (r"\bESAAMLG\b", "E S A A M L G"),
    (r"\bFIAMLA\b", "fee amla"), (r"\bSIAM\b", "sigh am"), (r"\bAMLA\b", "amla"), (r"\bGIC(\d)\b", r"G I C \1"),
    (r"\bvs\b", "versus"), (r"\be\.g\.", "for example"), (r"\bi\.e\.", "that is"), (r"[*_]", ""), (r"\bDr\b", "debit"), (r"\bCr\b", "credit"),
]


def spoken(text):
    for pattern, to in SAY:
        text = re.sub(pattern, to, text)
    return text


options = ort.SessionOptions()
options.intra_op_num_threads = max(1, (os.cpu_count() or 1) // shares)
session = ort.InferenceSession(os.path.join(model_dir, "kokoro-v1.0.onnx"), options, providers=["CPUExecutionProvider"])
kokoro = Kokoro.from_session(session, os.path.join(model_dir, "voices-v1.0.bin"))


def say(who, text):
    audio, _ = kokoro.create(spoken(text), voice=VOICE[who], speed=1.0, lang="en-gb")
    return audio


def gap(seconds):
    return np.zeros(int(RATE * seconds), dtype=np.float32)


index_file = os.path.join(out_dir, "index.json")
os.makedirs(out_dir, exist_ok=True)


def read_index():
    return json.load(open(index_file)) if os.path.exists(index_file) else {}


index = read_index()
for n, e in enumerate(json.load(open(episodes_file))):
    if n % shares != share:
        continue
    key = f"{e['paper']}-{e['unit']}"
    mark = hashlib.sha256((VERSION + json.dumps(e, sort_keys=True)).encode()).hexdigest()[:12]
    target = os.path.join(out_dir, f"{key}.mp3")
    if index.get(key, {}).get("mark") == mark and os.path.exists(target):
        continue
    parts = [say("A", f"NuLekol. {e['title']}."), gap(0.6)]
    for line in e["talk"]:
        parts += [say(line["who"], line["text"]), gap(0.28)]
    parts += [gap(0.5), say("A", "Your turn. Two quick questions. Answer before the pause ends."), gap(0.5)]
    for q in e["quiz"]:
        parts += [say("B", q["q"]), gap(0.3)]
        for letter, option in zip("ABCD", q["options"]):
            parts += [say("B", f"{letter}. {option}."), gap(0.2)]
        parts += [gap(4.5), say("A", f"The answer is {'ABCD'[q['at']]}. {q['options'][q['at']]}. {q['why']}"), gap(0.7)]
    parts += [say("A", "That's it for this episode. Try the practice questions while it is fresh.")]
    audio = np.concatenate(parts)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-17:TP=-2", "-ar", str(RATE), "-ac", "1", "-b:a", "32k", target], input=audio.astype(np.float32).tobytes(), check=True)
    seconds = round(len(audio) / RATE)
    with open(os.path.join(out_dir, ".lock"), "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        now = read_index()
        now[key] = {"mark": mark, "seconds": seconds}
        with open(index_file, "w") as f:
            json.dump(dict(sorted(now.items())), f, indent=0)
    print(key, seconds, flush=True)
