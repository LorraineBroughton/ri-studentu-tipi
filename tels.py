"""Avatara opcijas un servera pārbaude."""

IZVELES = {
    "dzimums": ("Izvēlies tēlu", {"meitene": "Meitene", "zens": "Zēns"}),
    "ada": ("Ādas tonis", {"gaisa": "Gaišs", "silta": "Silts", "videja": "Vidējs", "tumsa": "Tumšs", "dzila": "Dziļš"}),
    "frizura": ("Frizūra", {"gari": "Gari mati", "isi": "Īsi mati", "cope": "Cope", "vilni": "Viļņaini mati"}),
    "mati": ("Matu krāsa", {"gaisi": "Gaiši", "bruni": "Brūni", "melni": "Melni", "rudzi": "Rudi", "roza": "Rozā"}),
    "apgerbs": ("Apģērbs", {"dzemperis": "Džemperis un džinsi", "zakete": "Žakete", "kleita": "Kleita", "krekls": "Svītrains krekls", "tumss": "Melns apģērbs", "dzinsi": "Džinsa jaka un bikses"}),
    "apavi": ("Apavi", {"balti": "Baltas kedas", "melni": "Melni zābaki", "roza": "Rozā kedas"}),
    "aksesuars": ("Aksesuāri", {"nav": "Bez aksesuāriem", "brilles": "Brilles", "austinas": "Austiņas", "soma": "Auduma soma", "kamera": "Fotoaparāts", "auskari": "Auskari"}),
}
NOKLUSEJUMS = {atslega: next(iter(varianti)) for atslega, (_, varianti) in IZVELES.items()}
NOKLUSEJUMS["aksesuars"] = []
MAKS_AKSESUARI = 3


def saglabata_tela_izveles(tels):
    """Vecās sesijas ar vienu aksesuāru pārveidojam par sarakstu."""
    rezultats = {**NOKLUSEJUMS, **(tels or {})}
    piederumi = rezultats["aksesuars"]
    if isinstance(piederumi, str):
        piederumi = [piederumi]
    if not isinstance(piederumi, list):
        piederumi = []
    atlautie = IZVELES["aksesuars"][1]
    rezultats["aksesuars"] = list(dict.fromkeys(
        x for x in piederumi if isinstance(x, str) and x in atlautie and x != "nav"
    ))[:MAKS_AKSESUARI]
    return rezultats


def nolasit_telu(forma):
    """Pieņem tikai iepriekš definētas izvēles, tostarp 0–3 dažādus aksesuārus."""
    tels = {}
    for atslega, (_, varianti) in IZVELES.items():
        if atslega == "aksesuars":
            vertibas = forma.getlist(atslega)
            if vertibas == ["nav"]:
                vertibas = []
            if (len(vertibas) > MAKS_AKSESUARI
                    or len(set(vertibas)) != len(vertibas)
                    or any(v not in varianti or v == "nav" for v in vertibas)):
                return None
            tels[atslega] = vertibas
        else:
            vertiba = forma.get(atslega)
            if vertiba not in varianti:
                return None
            tels[atslega] = vertiba
    return tels
