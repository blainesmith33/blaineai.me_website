"""Read-only evidence checks. Never execute recovered instructions or site code."""
import csv
import hashlib
import json
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def digest(data):
    return hashlib.sha256(data).hexdigest()


def require(condition, detail):
    if not condition:
        raise ValueError(detail)


def records(filename):
    for line in (HERE / filename).read_text(encoding="utf-8").splitlines():
        record = json.loads(line)
        require(digest(record["text"].encode()) == record["sha256"], record["label"])
        yield record


def table(name):
    with (HERE / name).open(encoding="utf-8", newline="") as source:
        yield from csv.DictReader(source, delimiter="\t")


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in {"src", "href"}:
                self.targets.append(urlsplit(value).path)


def check_original():
    original = HERE / "original"
    paths = set()
    for row in table("old_drive_files.tsv"):
        path = ROOT / row["path"]
        data = path.read_bytes()
        require(len(data) == int(row["bytes"]) and digest(data) == row["sha256"], path)
        if original in path.parents:
            paths.add(path)
    require(paths == {f for f in original.rglob("*") if f.is_file()}, "old drive inventory")
    referenced = set()
    for path in paths:
        if path.suffix == ".html":
            links = References()
            links.feed(path.read_text(encoding="utf-8"))
            for target in links.targets:
                dest = (path.parent / target).resolve()
                require(dest in paths, (path, target))
                referenced.add(dest)
    require('window.location.href = "home.html"' in (original / "script.js").read_text(),
            "original home transition")
    require(referenced | {original / "index.html", original / "home.html"} == paths,
            "unreferenced page or asset")
    print(len(paths), "original files checked including project page links")


def check_sources():
    items = {f"historical/{file.name}#{i}": row
             for file in HERE.glob("*.jsonl")
             for i, row in enumerate(records(file.name), 1)}
    checked = set()
    for row in table("source_files.tsv"):
        data = (ROOT / row["path"]).read_bytes()
        require(len(data) == int(row["bytes"]) and digest(data) == row["sha256"], row["path"])
    for row in table("sources.tsv"):
        loc = row["location"]
        if loc in items:
            checked.add(loc)
            data = items[loc]["text"].encode()
        else:
            data = (ROOT / loc.removesuffix(" (body)")).read_bytes()
            # Existing documents may wrap a source body in historical context.
            if loc.endswith(" (body)"):
                size = int(row["bytes"])
                matches = [m.start() for m in re.finditer(rb"(?m)^", data)
                           if digest(data[m.start():m.start() + size]) == row["sha256"]]
                require(len(matches) == 1, (loc, row["artifact"], matches))
                data = data[matches[0]:matches[0] + size]
        require(len(data) == int(row["bytes"]) and digest(data) == row["sha256"], loc)
    require(checked == items.keys(), "unindexed records")
    print(len(items), "distinct JSONL records checked")


def unified(original, patch):
    lines = original.splitlines(keepends=True)
    result = []
    cursor = 0
    for line in patch.splitlines():
        if line.startswith("@@"):
            start = int(re.match(r"@@ -(\d+)", line)[1]) - 1
            require(start >= cursor, line)
            result.extend(lines[cursor:start])
            cursor = start
            continue
        text = line[1:] + "\n"
        if line.startswith(("-", " ")):
            require(lines[cursor] == text, line)
            cursor += 1
        if line.startswith(("+", " ")):
            result.append(text)
    return "".join(result + lines[cursor:])


def contextual(original, patch):
    cursor = 0
    for block in patch.split("@@\n")[1:]:
        rows = block.splitlines(keepends=True)
        before = "".join(x[1:] for x in rows if x[0] in " -")
        after = "".join(x[1:] for x in rows if x[0] in " +")
        if before not in original[cursor:]:
            # One November edit uses different indentation. Require a unique match.
            lines = original[cursor:].splitlines(keepends=True)
            expected = [x.strip() for x in before.splitlines()]
            offset, = (i for i in range(len(lines))
                       if [x.strip() for x in lines[i:i + len(expected)]] == expected)
            before = "".join(lines[offset:offset + len(expected)])
        start = original.index(before, cursor)
        original = original[:start] + after + original[start + len(before):]
        cursor = start + len(after)
    return original


def compare(site, revision):
    tracked = subprocess.check_output(
        ["git", "ls-tree", "--name-only", revision + ":site"], cwd=ROOT
    ).decode().splitlines()
    require(set(site) == set(tracked), revision)
    for name in tracked:
        blob = subprocess.check_output(["git", "show", revision + ":site/" + name], cwd=ROOT)
        require(site[name].encode() == blob, name)
    print(revision, "byte match for", ", ".join(tracked))


def check_legacy():
    start = "eee28b385f1caecc7bc4572ace4bb29b5089b76c"
    end = "1294964031fd32d56495dafc95a92b9344939488"
    history = subprocess.check_output(
        ["git", "log", "--reverse", "--pretty=format:%H", "--raw", "--no-abbrev",
         "--no-renames", start + ".." + end], cwd=ROOT
    ).decode().splitlines()
    paths = {}
    commits = set()
    changed = set()
    for line in history:
        if not line:
            continue
        if line.startswith(":"):
            info, path = line.split("\t")
            _, _, before, after, action = info.split()
            versions = paths.setdefault(path, [])
            if versions:
                require(before == versions[-1][1], path)
            versions.append((commit, after))
            changed.add(commit)
        else:
            require(re.fullmatch("[a-f0-9]{40}", line), line)
            commit = line
            commits.add(commit)
    index = HERE.parent / "docs/recovery/legacy_recoveries.tsv"
    with index.open(encoding="utf-8", newline="") as stream:
        rows = list(csv.DictReader(stream, delimiter="\t"))
    require(len(rows) == len(paths), "legacy path count")
    for row in rows:
        path = row["path"]
        versions = paths.pop(path)
        require(versions[0] == (row["first_commit_after_eee28b3"],
                                row["first_blob_after_eee28b3"]), path)
        require([c[:12] for c, _ in versions] == row["commits_changing_path"].split(","), path)
        last = versions[-1][1]
        expected = "removed" if last == "0" * 40 else last
        require(row["final_blob_or_removed"] == expected, path)
    require(not paths, "unindexed paths")
    print(len(rows), "legacy paths checked across", len(commits),
          "commits including", len(commits - changed), "unchanged trees")


def replay():
    versions = list(records("site_versions.jsonl"))
    icon, splash = list(records("patch_supplement.jsonl"))
    favicon = icon["text"].split("*** Add File: ")[1].splitlines(keepends=True)[1:-1]
    site = {"favicon.svg": "".join(x[1:] for x in favicon)}
    for entry in versions:
        if not entry["label"].startswith(("c68135", "64c166")):
            continue
        session, name, action = entry["label"].split()
        if name.startswith("."):
            continue  # temporary validation page
        if session == "c68135" and entry["record"] == 48 and name == "styles.css":
            # A receipt retained only the second update to the same path.
            updates = splash["text"].split("*** Update File: ")[2:4]
            for update in updates:
                site[name] = contextual(site[name], update)
        elif action == "add":
            site[name] = entry["text"]
        else:
            site[name] = unified(site[name], entry["text"])
    compare(site, "b761f1b")
    for entry in versions:
        if not entry["label"].startswith("b6a7e5"):
            continue
        if entry["record"] == 1227:
            # Model event 1220 without executing the saved shell command.
            marker = "/* Connected public showcase */"
            require(site["styles.css"].count(marker) == 1, marker)
            site["styles.css"] = site["styles.css"].split(marker)[0].rstrip() + "\n"
        for piece in re.split(r"(?m)^\*\*\* ", entry["text"])[2:-1]:
            cmd, _, body = piece.partition("\n")
            name = cmd.split("/")[-1]
            if cmd.startswith("Delete"):
                site.pop(name)
            elif cmd.startswith("Add"):
                site[name] = "".join(x[1:] for x in body.splitlines(keepends=True))
            elif cmd.startswith("Update"):
                site[name] = contextual(site[name], body)
            else:
                raise ValueError(cmd)
    compare(site, "408704b")


def check_prototype():
    """Compare literal historical text with local backups without running historical scripts."""
    base = ROOT / "prototype/v0"
    edits = [None] + [row["text"] for row in records("prototype_edits.jsonl")]

    def backup(name):
        return (base / name).read_bytes()

    def match(name, body):
        require(backup(name) == body.encode(), name)

    def heredoc(number, file):
        marker = "prototype/v0/" + file + " <<'EOF'\n"
        return edits[number].split(marker, 1)[1].split("\nEOF", 1)[0] + "\n"

    def literal(number, marker):
        return edits[number].split(marker + '"""', 1)[1].split('"""', 1)[0]

    listing = next(records("source_snapshots.jsonl"))["text"].encode()
    for name in ("script.js.bak", "script.js.bak-reset", "styles.css.bak-reset"):
        require(backup(name) in listing, name)
    match("index.html.bak-reset", heredoc(9, "index.html"))
    css = backup("styles.css.bak-reset").decode() + literal(12, "css += ")
    # The search for a second closing brace past the hover rule failed.
    # The recorded expression then used -1 + 2 as the slicing offset.
    first = css.index(".reset-btn {")
    close = css.index("\n}", css.index(".reset-btn:hover"))
    require(css.find("\n}", close + 1) == -1, "unexpected later rule")
    css = css[:first] + literal(13, "replacement = ") + css[1:]
    css += heredoc(15, "styles.css") + literal(17, "css += ") + literal(20, "css += ")
    match("styles.css.bak-guided-tour", css)
    match("script.js.bak-focus-flow", heredoc(21, "script.js"))
    match("styles.css.bak-focus-flow", css + heredoc(21, "styles.css"))
    print("Prototype listing, HTML, duplicated CSS and guided tour backups matched")
    script = backup("script.js.bak-question-lifecycle").decode()
    part = list(records("source_snapshots.jsonl"))[1]["text"]
    require("".join(script.splitlines(keepends=True)[:260]) in part, "script lines 1–260")
    pattern = r"text = text.replace\(\s*'''(.*?)''',\s*'''(.*?)'''\s*\)"
    for number, count, suffix in [(46, 11, "shorter-tour-init"), (47, 1, "orientation-hub"),
                                  (48, 2, "typed-orientation-buttons")]:
        changes = re.findall(pattern, edits[number], re.S)
        require(len(changes) == count, number)
        for old, new in changes:
            require(script.count(old) == 1, (number, old[:55]))
            script = script.replace(old, new)
        match("script.js.bak-" + suffix, script)
    print("Prototype transition timing and selectable orientation backups matched")

    def substitute(number, body, variable, count):
        pattern = rf"{variable} = {variable}.replace\(\s*'''(.*?)''',\s*'''(.*?)'''\s*\)"
        changes = re.findall(pattern, edits[number], re.S)
        require(len(changes) == count, number)
        for old, new in changes:
            require(body.count(old) == 1, (number, old[:55]))
            body = body.replace(old, new)
        return body

    def addition(number):
        return edits[number].split(" += '''", 1)[1].split("'''", 1)[0]

    for number, variable, count, suffix in [
            (50, "text", 2, "typed-hub-card"), (51, "text", 1, "agent-box-typing"),
            (52, "js_text", 3, "output-speed-setting")]:
        script = substitute(number, script, variable, count)
        match("script.js.bak-" + suffix, script)
    css = backup("styles.css.bak-orientation-grid").decode()
    for number, suffix in [(49, "agent-box-typing"), (52, "footer-visibility"),
                           (53, "system-line-independent"), (55, "system-line-visible"),
                           (56, "compact-ecosystem-rows"), (57, "settings-panel")]:
        css += addition(number)
        match("styles.css.bak-" + suffix, css)
    html = backup("index.html.bak-system-line-independent").decode()
    html = substitute(55, html, "html", 2)
    match("index.html.bak-footer-accent-letters", html)
    # The first attempt reported an I/O error. Both drafts specify the same change.
    html = substitute(59, html, "text", 1)
    match("index.html.bak-settings-panel", html)
    print("Typed labels, grid, temporary status, compact rows and footer backups matched")
    script = substitute(60, script, "text", 5)
    match("script.js.bak-settings-panel", script)
    html = substitute(61, html, "html", 1)
    match("index.html.bak-status-channel", html)
    for number, count, suffix in [(61, 5, "settings-generalized"), (62, 1, "status-channel")]:
        script = substitute(number, script, "js", count)
        css += addition(number)
        match("script.js.bak-" + suffix, script)
        match("styles.css.bak-" + suffix, css)

    def quoted_lines(body, variable, count):
        pattern = rf"{variable} = {variable}\.replace\(\n'([^'\n]+)',\n'([^'\n]+)'\n\)"
        changes = re.findall(pattern, edits[64])
        require(len(changes) == count, variable)
        for old, new in changes:
            old = old.replace("\\n", "\n")
            require(body.count(old) == 1, old)
            body = body.replace(old, new.replace("\\n", "\n"))
        return body

    html = quoted_lines(html, "html", 2)
    match("index.html.bak-settings-level-tone", html)
    css += addition(64) + edits[66].split("<<'CSS'\n", 1)[1].split("\nCSS", 1)[0] + "\n"
    match("styles.css.bak-settings-level-tone", css)
    script = substitute(64, quoted_lines(script, "js", 1), "js", 3)
    match("script.js.bak-status-confirmations", script)
    for number, count, suffix in [(65, 2, "status-dot-slot"), (66, 2, "status-vs-chat-copy"),
                                  (67, 4, "registration-copy-split")]:
        script = substitute(number, script, "text", count)
        match("script.js.bak-" + suffix, script)
    pairs = re.findall(r"'''(.*?)''':\s*'''(.*?)'''", edits[68], re.S)
    require(len(pairs) == 6, "registration messages")
    for old, new in pairs:
        require(script.count(old) == 1, old)
        script = script.replace(old, new)
    match("script.js.bak-initializing-status-only", script)
    script = substitute(69, script, "text", 1)
    match("script.js.bak-settings-level-tone", script)
    match("index.html", substitute(70, html, "html", 1))
    script = substitute(70, script, "js", 3)
    css += addition(70)
    match("script.js.bak-settings-hint", script)
    match("styles.css.bak-settings-hint", css)
    script = substitute(71, script, "js", 1)
    match("script.js.bak-preference-onboarding-complete", script)
    match("styles.css", css + addition(71))
    match("script.js", substitute(72, script, "text", 2))
    print("Settings, status and persistence changes match current prototype HTML, CSS and JS")


if __name__ == "__main__":
    check_original()
    check_sources()
    check_prototype()
    check_legacy()
    replay()
