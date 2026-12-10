#!/usr/bin/env python3
"""Fetch a public-domain text from Standard Ebooks (GitHub) into ../texts/<key>.json for the in-box reader.

Usage:
  python3 fetch_texts.py <key> <standardebooks-repo> [file-filter ...]
  e.g. python3 fetch_texts.py frankenstein mary-shelley_frankenstein
       python3 fetch_texts.py doorwall h-g-wells_short-fiction the-door-in-the-wall

Without filters, every body file in the spine is used (front and back matter skipped).
A filter keeps only spine files whose name contains it.
Output shape: {"sections": [{"h": heading, "p": [paragraphs]}], "words": n, "source": "..."}
Rewritten 10 Dec 2026 (the original script was lost with an old chat workspace).
"""
import json, re, sys, urllib.request
from html.parser import HTMLParser

RAW = "https://raw.githubusercontent.com/standardebooks/{repo}/master/src/epub/{path}"
SKIP = re.compile(r"(titlepage|imprint|colophon|uncopyright|halftitle|toc|loi|endnotes|dedication|epigraph|copyright)")

def get(repo, path):
    with urllib.request.urlopen(RAW.format(repo=repo, path=path)) as r:
        return r.read().decode("utf-8")

class Body(HTMLParser):
    def __init__(self):
        super().__init__(); self.sections = []; self.buf = None; self.kind = None; self.skip = 0; self.skiptag = None; self.hg = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if self.skip: 
            if tag == self.skiptag: self.skip += 1
            return
        if "noteref" in (a.get("epub:type") or "") or tag == "sup":
            self.skip, self.skiptag = 1, tag; return
        if tag == "hgroup":
            self.hg, self.kind, self.buf = 1, "h", []
        elif self.hg and tag in ("h2", "h3", "h4", "h5", "h6", "p"):
            if self.buf and "".join(self.buf).strip(): self.buf.append(" · ")
        elif tag in ("h2", "h3", "h4") and self.kind is None:
            self.kind, self.buf = "h", []
        elif tag == "p" and self.kind is None:
            self.kind, self.buf = "p", []
        elif tag == "br" and self.buf is not None:
            self.buf.append(" ")
    def handle_endtag(self, tag):
        if self.skip:
            if tag == self.skiptag: self.skip -= 1
            return
        if self.hg and tag != "hgroup":
            return
        if self.kind == "h" and tag in ("h2", "h3", "h4", "hgroup"):
            self.hg = 0
            text = re.sub(r"\s+", " ", "".join(self.buf)).strip()
            if text:
                if self.sections and not self.sections[-1]["p"]:
                    self.sections[-1]["h"] += " · " + text
                else:
                    self.sections.append({"h": text, "p": []})
            self.kind = self.buf = None
        elif self.kind == "p" and tag == "p":
            text = re.sub(r"\s+", " ", "".join(self.buf)).strip()
            if text:
                if not self.sections: self.sections.append({"h": "", "p": []})
                self.sections[-1]["p"].append(text)
            self.kind = self.buf = None
    def handle_data(self, d):
        if self.buf is not None and not self.skip: self.buf.append(d)

def main():
    key, repo, *filters = sys.argv[1:]
    opf = get(repo, "content.opf")
    hrefs = dict(re.findall(r'<item[^>]*id="([^"]+)"[^>]*href="([^"]+)"', opf))
    hrefs.update({i: h for h, i in re.findall(r'<item[^>]*href="([^"]+)"[^>]*id="([^"]+)"', opf)})
    spine = [hrefs[i] for i in re.findall(r'<itemref[^>]*idref="([^"]+)"', opf)]
    files = [f for f in spine if not SKIP.search(f)]
    if filters: files = [f for f in files if any(x in f for x in filters)]
    if not files: sys.exit("no matching files in the spine: " + ", ".join(spine))
    p = Body()
    for f in files: p.feed(get(repo, f))
    secs = [s for s in p.sections if s["p"]]
    words = sum(len(x.split()) for s in secs for x in s["p"])
    out = {"sections": secs, "words": words, "source": "Standard Ebooks · public domain"}
    path = f"../texts/{key}.json"
    json.dump(out, open(path, "w"), ensure_ascii=False)
    print(f"{path}: {len(secs)} sections, {words} words (~{round(words/230)} min at 230 wpm) from {len(files)} files")

if __name__ == "__main__":
    main()
