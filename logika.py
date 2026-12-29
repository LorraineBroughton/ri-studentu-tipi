"""Spēles punktu sistēma, kas nav atkarīga no tīmekļa interfeisa."""

import json
from pathlib import Path

DATI = json.loads((Path(__file__).parent / "speles_dati.json").read_text(encoding="utf-8"))
TIPI = {tips["id"]: tips for tips in DATI["tipi"]}
JAUTAJUMI = DATI["jautajumi"]


def aprekinat_punktus(atbildes, soma=()):
    """Atbilžu vārdnīca: jautājuma numurs -> izvēlētās atbildes numurs."""
    punkti = {tips: 0 for tips in TIPI}
    for jautajums in JAUTAJUMI:
        izvele = atbildes.get(str(jautajums["id"]))
        for atbilde in jautajums["atbildes"]:
            if atbilde["id"] == izvele:
                punkti[atbilde["tips"]] += 2
    # Katrs atšķirīgs somas priekšmets dod vienu papildpunktu.
    for tips in set(soma):
        if tips in punkti:
            punkti[tips] += 1
    return punkti


def lideri(punkti):
    """Atgriež visus tipus, kuriem ir vienāds lielākais punktu skaits."""
    lielakais = max(punkti.values())
    return [tips for tips, skaits in punkti.items() if skaits == lielakais]
