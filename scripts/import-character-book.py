"""Extract the user's supplied EPUB entries into a local learning dataset."""
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

ns = {"h": "http://www.w3.org/1999/xhtml"}
def text(node):
    return re.sub(r"\s+", " ", "".join(node.itertext())).strip()
def spans(node, style):
    return [text(span) for span in node.findall(".//h:span", ns) if span.get("class") == style]

entries = []
reviews = []
with zipfile.ZipFile(sys.argv[1]) as book:
    names = sorted([n for n in book.namelist() if re.search(r"Section\d+_\d+\.xhtml$", n)],
                   key=lambda name: int(re.search(r"_(\d+)\.xhtml", name)[1]))
    for name in names:
        lesson = int(re.search(r"_(\d+)\.xhtml", name)[1])
        root = ET.fromstring(book.read(name))
        body = root.find(".//h:div[@class='side-margin']", ns)
        current = None
        compound = None
        for node in body:
            if node.get("class") in ("tbx", "tbx1"):
                chars = spans(node, "textStyle47")
                if not chars:
                    continue
                current = {"character": chars[0].strip(), "pinyin": spans(node, "textStyle43")[0],
                           "meaning": " ".join(spans(node, "textStyle48")), "bookLesson": lesson,
                           "radical": "", "compounds": [], "examples": []}
                entries.append(current)
                compound = None
            elif current is not None:
                content = text(node)
                if content.startswith("Lesson ") and "Review Activities" in content:
                    current = None
                    continue
                if content.startswith("Radical:"):
                    current["radical"] = content.removeprefix("Radical:").strip()
                if node.get("class") == "rv1":
                    han = "".join(spans(node, "textStyle53")).replace(" ", "")
                    py = " ".join(spans(node, "textStyle21"))
                    meaning = " ".join(spans(node, "textStyle52")[1:])
                    if han:
                        compound = {"word": han, "pinyin": py, "meaning": meaning}
                        current["compounds"].append(compound)
                elif node.get("class") == "ip1" and content:
                    current["examples"].append(content)
        # Retain review prompts for a readable source-reference panel.
        paragraphs = [text(node) for node in body if node.tag.endswith("p")]
        start = next((i for i, p in enumerate(paragraphs) if "Review Activities" in p), len(paragraphs))
        reviews.append({"lesson": lesson, "prompts": [p for p in paragraphs[start+1:] if p and len(p)>3]})

assert len(entries) == 250, len(entries)
assert len({entry["character"] for entry in entries}) == 250
Path("dist/book-characters.json").write_text(json.dumps({"entries": entries, "reviews": reviews}, ensure_ascii=False), encoding="utf8")
print("Imported", len(entries), "characters from", len(names), "lessons")
for lesson in range(1,24):
    print(lesson, "".join(e["character"] for e in entries if e["bookLesson"]==lesson))
