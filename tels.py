"""Avatara opcijas un servera pārbaude."""

IZVELES = {
    "dzimums": ("Izvēlies tēlu", {"meitene": "Meitene", "zens": "Zēns"}),
    "ada": ("Ādas tonis", {"gaisa": "Gaišs", "silta": "Silts", "videja": "Vidējs", "tumsa": "Tumšs", "dzila": "Dziļš"}),
    "frizura": ("Frizūra", {"gari": "Gari mati", "isi": "Īsi mati", "cope": "Cope", "vilni": "Viļņaini mati"}),
    "mati": ("Matu krāsa", {"gaisi": "Gaiši", "bruni": "Brūni", "melni": "Melni", "rudzi": "Rudi", "roza": "Rozā"}),
    "apgerbs": ("Apģērbs", {"dzemperis": "Džemperis un džinsi", "zakete": "Žakete", "kleita": "Kleita", "krekls": "Svītrains krekls", "tumss": "Melns apģērbs", "dzinsi": "Džinsa jaka un bikses"}),
    "apavi": ("Apavi", {"balti": "Baltas kedas", "melni": "Melni zābaki", "roza": "Rozā kedas"}),
    "aksesuars": ("Aksesuārs", {"nav": "Bez aksesuāra", "brilles": "Brilles", "austinas": "Austiņas", "soma": "Auduma soma", "kamera": "Fotoaparāts", "auskari": "Auskari"}),
}
NOKLUSEJUMS = {atslega: next(iter(varianti)) for atslega, (_, varianti) in IZVELES.items()}


def nolasit_telu(forma):
    """Pieņem tikai iepriekš definētas vizuālās izvēles."""
    tels = {}
    for atslega, (_, varianti) in IZVELES.items():
        vertiba = forma.get(atslega)
        if vertiba not in varianti:
            return None
        tels[atslega] = vertiba
    return tels
