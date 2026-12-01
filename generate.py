#!/usr/bin/env python3
"""generate.py – samlar EXAKT de meningar appen säger till stemmer.json.

Meningarna byggs i data.js (frågor, svar, fel, ledtrådar, nivåklart).
Vi hämtar dem ur data.js via node, så att ljudfilerna alltid matchar
den text som faktiskt skickas till tala().
"""
import json
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))

DUMP = r"""
global.window = {};
require('./public/data.js');
const O = globalThis.OHM;
const ut = [];
for (const q of O.UPPGIFTER) { ut.push(q.fraga, q.svar, q.fel, q.hint); }
for (const s of O.FRASER) ut.push(s);
console.log(JSON.stringify(ut));
"""


def main():
    p = subprocess.run(["node", "-e", DUMP], cwd=HERE, capture_output=True, text=True)
    assert p.returncode == 0, p.stderr
    lines = json.loads(p.stdout)
    sedda, ut = set(), []
    for s in lines:
        if s not in sedda:
            sedda.add(s)
            ut.append(s)
    with open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8") as f:
        json.dump(ut, f, ensure_ascii=False, indent=1)
    print(f"{len(ut)} meningar -> stemmer.json")
    print(f"varav frågor: {sum(1 for s in ut if s.endswith('.'))}")


main()
