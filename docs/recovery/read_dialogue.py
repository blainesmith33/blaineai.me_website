"""Read an unabridged local dialogue range by ID prefix, without writing any exports."""
import argparse
import csv
import hashlib
import json
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPOS = HERE.parents[2]


def load_sources(row):
    cid = row["conversation_id"]
    if row["central_shard"] != "-":
        name = "conversations-" + row["central_shard"] + ".json"
        archive = REPOS.parent / "chat_exports/OpenAI-export/Conversations"
        shard, = archive.rglob(name)
        with shard.open(encoding="utf-8") as f:
            yield name, next(x for x in json.load(f) if x["conversation_id"] == cid)
    seen = set()
    for item in filter(None, row["locations"].split(",")):
        source, checksum = item.split("#")
        root, mode = source.split("@")
        if checksum in seen:
            continue
        if not re.fullmatch(r"[A-Za-z0-9_.-]+", root) or root in (".", ".."):
            raise ValueError(root)
        if mode == "worktree":
            data = None
            for candidate in (REPOS / root).rglob("*.json"):
                if candidate.is_symlink() or ".git" in candidate.parts:
                    continue
                raw = candidate.read_bytes()
                if hashlib.sha256(raw).hexdigest().startswith(checksum):
                    data = raw
                    break
            if data is None:
                raise FileNotFoundError(item)
        else:
            if not re.fullmatch("git:[0-9a-f]{12}", mode):
                raise ValueError(mode)
            data = subprocess.check_output(
                ["git", "-C", REPOS / root, "cat-file", "blob", mode[4:]]
            )
        if not hashlib.sha256(data).hexdigest().startswith(checksum):
            raise ValueError(item)
        doc = json.loads(data)
        if doc["conversation_id"] != cid:
            raise ValueError(cid)
        seen.add(checksum)
        yield item, doc


def dialogue(row):
    seen = set()
    for source, doc in load_sources(row):
        messages = []
        for node in doc["mapping"].values():
            msg = node.get("message")
            if not msg or msg["author"]["role"] not in ("user", "assistant"):
                continue
            if msg.get("channel") == "analysis":
                continue
            content = msg["content"]
            if content["content_type"] not in ("text", "multimodal_text", "code"):
                continue
            text = "\n".join(x for x in content.get("parts", [content.get("text", "")])
                             if isinstance(x, str))
            if text.strip():
                messages.append((msg.get("create_time") or 0, msg["author"]["role"],
                                 text, msg["id"], node.get("parent")))
        for _, role, text, mid, parent in sorted(messages):
            key = (mid, role, parent, text)
            if key not in seen:
                seen.add(key)
                yield source, role, mid, parent, text


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id8")
    parser.add_argument("start", type=int, nargs="?", default=1)
    parser.add_argument("end", type=int, nargs="?")
    parser.add_argument("--count", action="store_true")
    args = parser.parse_args()
    with (HERE / "conversation_discovery.tsv").open(encoding="utf-8") as stream:
        selected, = (r for r in csv.DictReader(stream, delimiter="\t")
                     if r["id8"] == args.id8 and r["conversation_id"])
    count = 0
    for count, (name, role, mid, parent, body) in enumerate(dialogue(selected), 1):
        if not args.count and count >= args.start and (args.end is None or count <= args.end):
            print(count, name, role, mid, "parent", parent)
            print(body)
    print("Dialogue records", count)
