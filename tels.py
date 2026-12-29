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
# Zēnu garderobe: ādas un matu krāsas, apavi un aksesuāri ir kopīgi.
IZVELES_ZENAM = {
    **IZVELES,
    "frizura": ("Frizūra", {
        "isi": "Īsi, spuraini mati",
        "sanu_celins": "Mati ar sānu celiņu",
        "cirtas": "Cirtaini mati",
        "iss_skujums": "Ļoti īss griezums",
        "viduscelins": "Mati ar vidusceliņu",
    }),
    "apgerbs": ("Apģērbs", {
        "hudijs": "Hūdijs un cargo bikses",
        "t_krekls": "T-krekls un džinsi",
        "virskrekls": "Krekls virs T-krekla",
        "bomberjaka": "Bomberjaka un džinsi",
        "uzvalks": "Uzvalks",
        "sporta": "Treniņtērps",
    }),
}

# Veca zēna tēla sesijai saglabājam krāsas un aksesuārus, bet pārceļam
# iepriekšējās garderobes izvēles uz līdzīgāko jauno variantu.
VECAS_ZENA_IZVELES = {
    "frizura": {"gari": "viduscelins", "vilni": "cirtas", "cope": "viduscelins"},
    "apgerbs": {"dzemperis": "hudijs", "zakete": "uzvalks", "kleita": "t_krekls",
                "krekls": "t_krekls", "tumss": "sporta", "dzinsi": "bomberjaka"},
}

def garderoba(dzimums):
    return IZVELES_ZENAM if dzimums == "zens" else IZVELES


NOKLUSEJUMS = {atslega: next(iter(varianti)) for atslega, (_, varianti) in IZVELES.items()}
NOKLUSEJUMS["aksesuars"] = []
NOKLUSEJUMS_ZENAM = {**NOKLUSEJUMS, "dzimums": "zens", "frizura": "isi", "apgerbs": "hudijs"}
MAKS_AKSESUARI = 3


def saglabata_tela_izveles(tels):
    """Vecās sesijas ar vienu aksesuāru pārveidojam par sarakstu."""
    rezultats = {**NOKLUSEJUMS, **(tels or {})}
    if rezultats["dzimums"] == "zens":
        for atslega, parveidojumi in VECAS_ZENA_IZVELES.items():
            vertiba = rezultats[atslega]
            if vertiba not in IZVELES_ZENAM[atslega][1]:
                rezultats[atslega] = parveidojumi.get(vertiba, NOKLUSEJUMS_ZENAM[atslega])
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
    dzimums = forma.get("dzimums")
    if dzimums not in IZVELES["dzimums"][1]:
        return None
    for atslega, (_, varianti) in garderoba(dzimums).items():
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
