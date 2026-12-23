"""Run before every push: python3 tools/check.py"""
import json, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
seen, bad = {}, []
for f in ["bereishit","gemara","hebrew","tefilah","yeshivish"]:
    d = json.loads((root/"words"/f"{f}.json").read_text(encoding="utf-8"))
    for c in d["cards"]:
        for key in ("k","he","en","level"):
            if not c.get(key): bad.append(f"{f}: missing {key}: {c}")
        if c.get("level") not in d["levels"]: bad.append(f"{f}: unknown level {c.get('level')}: {c.get('he')}")
        if c.get("k") in seen: bad.append(f"{f}: id {c['k']} already used in {seen[c['k']]}")
        seen[c.get("k")] = f
        if "x" in c and len(c["x"]) != 2: bad.append(f"{f}: x must be [Hebrew, English]: {c['he']}")
    print(f"{f}: {len(d['cards'])} cards")
print("\n".join(bad) or "OK"); sys.exit(bool(bad))
