"""Punktu loģikas un Flask maršrutu pārbaudes (python -m unittest -v)."""
from collections import Counter
from pathlib import Path
import itertools
import json
import re
from html import unescape
import unittest

from app import app
from logika import JAUTAJUMI, TIPI, aprekinat_punktus, lideri
from tels import NOKLUSEJUMS, NOKLUSEJUMS_ZENAM, IZVELES, IZVELES_ZENAM, saglabata_tela_izveles


def izveleties_tipam(tips):
    return {str(q["id"]): next((a["id"] for a in q["atbildes"] if a["tips"] == tips),
                               q["atbildes"][0]["id"]) for q in JAUTAJUMI}


class SpelesTests(unittest.TestCase):
    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()

    def sagatavot_speletaju(self, klients=None):
        klients = klients or self.client
        klients.post("/sakt")
        klients.post("/tels", data={**NOKLUSEJUMS, "vards": "Tests"})
        klients.post("/soma", data={"prieksmets": ["canva", "idejas", "socialais"]})

    def test_datu_sadalijums(self):
        self.assertEqual(len(JAUTAJUMI), 10)
        self.assertEqual(len(TIPI), 7)
        skaits = Counter(a["tips"] for q in JAUTAJUMI for a in q["atbildes"])
        self.assertEqual(set(skaits), set(TIPI))
        self.assertTrue(all(skaits[t] == 6 for t in TIPI))

    def test_visi_tipi_sasniedzami(self):
        for tips in TIPI:
            punkti = aprekinat_punktus(izveleties_tipam(tips))
            self.assertEqual(sum(punkti.values()), 20)
            self.assertEqual(lideri(punkti), [tips])

    def test_spelet_no_sakuma_lidz_rezultatam(self):
        self.assertEqual(self.client.get("/").status_code, 200)
        self.sagatavot_speletaju()
        izveles = izveleties_tipam("canva")
        for q in JAUTAJUMI:
            n = q["id"]
            self.assertEqual(self.client.get(f"/jautajums/{n}").status_code, 200)
            rezultats = self.client.post(f"/jautajums/{n}",
                                        data={"atbilde": izveles[str(n)]})
            self.assertEqual(rezultats.status_code, 302)
        lapa = self.client.get("/rezultats")
        self.assertIn("Canva perfekcionists", lapa.get_data(as_text=True))
        self.client.post("/sakt")
        self.assertTrue(self.client.get("/rezultats").location.endswith("/tels"))

    def test_nederiga_atbilde_un_jautajumu_izlaisana(self):
        self.sagatavot_speletaju()
        self.assertEqual(self.client.post("/jautajums/1", data={"atbilde": "999"}).status_code, 400)
        self.assertEqual(self.client.post("/jautajums/1", data={}).status_code, 400)
        self.assertTrue(self.client.get("/jautajums/5").location.endswith("/jautajums/1"))

    def test_atgriesanas_un_atbildes_maina(self):
        self.sagatavot_speletaju()
        self.client.post("/jautajums/1", data={"atbilde": 1})
        self.client.post("/jautajums/2", data={"atbilde": 1})
        self.client.post("/jautajums/1", data={"atbilde": 2})
        with self.client.session_transaction() as sesija:
            self.assertEqual(aprekinat_punktus(sesija["atbildes"])["canva"], 2)
            self.assertEqual(aprekinat_punktus(sesija["atbildes"])["termini"], 2)

    def test_vienads_rezultats(self):
        for kombinacija in itertools.product(*(range(1, len(q["atbildes"])+1) for q in JAUTAJUMI)):
            atbildes = {str(i+1): v for i, v in enumerate(kombinacija)}
            vienadi = lideri(aprekinat_punktus(atbildes))
            if len(vienadi) > 1:
                break
        self.assertGreater(len(vienadi), 1)
        self.sagatavot_speletaju()
        with self.client.session_transaction() as sesija:
            sesija["atbildes"] = atbildes
            sesija["soma"] = []
        self.assertIn("Kura frāze", self.client.get("/rezultats").get_data(as_text=True))
        self.assertEqual(self.client.post("/rezultats", data={"tips": "neeksiste"}).status_code, 400)
        rezultats = self.client.post("/rezultats", data={"tips": vienadi[0]}, follow_redirects=True)
        self.assertIn(TIPI[vienadi[0]]["nosaukums"], rezultats.get_data(as_text=True))

    def test_tela_un_somas_izvele(self):
        self.client.post("/sakt")
        self.assertTrue(self.client.get("/jautajums/1").location.endswith("/tels"))
        # Nederīga frizūra netiek saglabāta.
        self.assertEqual(self.client.post("/tels", data={**NOKLUSEJUMS, "frizura":"nederiga"}).status_code, 400)
        self.client.post("/tels", data={**NOKLUSEJUMS, "vards":"Tests"})
        self.assertTrue(self.client.get("/jautajums/1").location.endswith("/soma"))
        self.assertEqual(self.client.post("/soma", data={"prieksmets": ["canva"]}).status_code, 400)
        self.assertEqual(self.client.post("/soma", data={"prieksmets": ["canva","canva","idejas"]}).status_code, 400)
        self.assertEqual(self.client.post("/soma", data={"prieksmets": ["canva","idejas","neeksiste"]}).status_code, 400)
        self.client.post("/soma", data={"prieksmets": ["canva","idejas","socialais"]})
        self.assertEqual(self.client.get("/jautajums/1").status_code, 200)
        with self.client.session_transaction() as sesija:
            self.assertEqual(sesija["vards"], "Tests")
            self.assertEqual(len(sesija["soma"]), 3)

    def test_meitenes_un_zena_tels(self):
        for dzimums in ["meitene", "zens"]:
            self.client.post("/sakt")
            lapa = self.client.get("/tels").get_data(as_text=True)
            self.assertIn('value="meitene"', lapa)
            self.assertIn('value="zens"', lapa)
            self.assertEqual(self.client.post("/tels", data={**NOKLUSEJUMS, "dzimums": "nederigs"}).status_code, 400)
            noklusejums = NOKLUSEJUMS_ZENAM if dzimums == "zens" else NOKLUSEJUMS
            self.assertEqual(self.client.post("/tels", data=noklusejums).status_code, 302)
            with self.client.session_transaction() as sesija:
                self.assertEqual(sesija["tels"]["dzimums"], dzimums)
            self.assertIn(f'data-dzimums="{dzimums}"', self.client.get("/tels").get_data(as_text=True))
            self.client.post("/soma", data={"prieksmets": ["canva", "idejas", "socialais"]})
            izveles = izveleties_tipam("canva")
            for q in JAUTAJUMI:
                self.client.post(f"/jautajums/{q['id']}", data={"atbilde": izveles[str(q['id'])]})
            self.assertIn(f'data-dzimums="{dzimums}"', self.client.get("/rezultats").get_data(as_text=True))

    def test_atseviskas_garderobes(self):
        for noklusejums, izveles in [(NOKLUSEJUMS, IZVELES),
                                     (NOKLUSEJUMS_ZENAM, IZVELES_ZENAM)]:
            for frizura, apgerbs in itertools.product(izveles["frizura"][1], izveles["apgerbs"][1]):
                self.client.post("/sakt")
                t = {**noklusejums, "frizura": frizura, "apgerbs": apgerbs}
                self.assertEqual(self.client.post("/tels", data=t).status_code, 302)
                with self.client.session_transaction() as sesija:
                    self.assertEqual(sesija["tels"], t)
        self.client.post("/sakt")
        for t in [{**NOKLUSEJUMS_ZENAM, "apgerbs": "kleita"},
                  {**NOKLUSEJUMS_ZENAM, "frizura": "cope"},
                  {**NOKLUSEJUMS, "apgerbs": "uzvalks"},
                  {**NOKLUSEJUMS, "frizura": "cirtas"}]:
            self.assertEqual(self.client.post("/tels", data=t).status_code, 400)

    def test_garderobas_formas_grupas(self):
        for t in (NOKLUSEJUMS, NOKLUSEJUMS_ZENAM):
            self.client.post("/sakt")
            self.client.post("/tels", data=t)
            lapa = self.client.get("/tels").get_data(as_text=True)
            grupas = re.findall(r'<fieldset class="garderobas-grupa" data-telam="([^"]+)"([^>]*)>', lapa)
            self.assertEqual(len(grupas), 4)
            for dzimums, atributi in grupas:
                self.assertEqual("disabled" in atributi, dzimums != t["dzimums"])
                self.assertEqual("hidden" in atributi, dzimums != t["dzimums"])

    def test_veca_zena_garderobe(self):
        vecais = {**NOKLUSEJUMS, "dzimums": "zens", "frizura": "vilni",
                  "apgerbs":"dzinsi", "aksesuars": ["brilles"]}
        saglabatais = saglabata_tela_izveles(vecais)
        self.assertEqual(saglabatais["frizura"], "cirtas")
        self.assertEqual(saglabatais["apgerbs"], "bomberjaka")
        self.assertEqual(saglabatais["aksesuars"], ["brilles"])

    def test_vairaki_aksesuari(self):
        for piederumi in [[], ["brilles"], ["brilles", "soma"],
                           ["brilles", "soma", "auskari"]]:
            self.client.post("/sakt")
            lapa = self.client.get("/tels").get_data(as_text=True)
            self.assertIn('type="checkbox" name="aksesuars"', lapa)
            self.assertEqual(self.client.post("/tels", data={**NOKLUSEJUMS, "aksesuars": piederumi}).status_code, 302)
            with self.client.session_transaction() as sesija:
                self.assertEqual(sesija["tels"]["aksesuars"], piederumi)
            self.assertIn(f'data-aksesuars="{",".join(piederumi)}"', self.client.get("/tels").get_data(as_text=True))
            self.client.post("/soma", data={"prieksmets": ["canva", "idejas", "socialais"]})
            izveles = izveleties_tipam("canva")
            for q in JAUTAJUMI:
                self.client.post(f"/jautajums/{q['id']}", data={"atbilde": izveles[str(q['id'])]})
            self.assertIn(f'data-aksesuars="{",".join(piederumi)}"', self.client.get("/rezultats").get_data(as_text=True))

    def test_aksesuari_ierobezojums_un_veca_sesija(self):
        self.client.post("/sakt")
        for piederumi in [["brilles", "soma", "kamera", "auskari"],
                           ["brilles", "brilles"], ["nederigs"], ["nav", "soma"]]:
            self.assertEqual(self.client.post("/tels", data={**NOKLUSEJUMS, "aksesuars": piederumi}).status_code, 400)
        self.assertEqual(self.client.post("/tels", data={**NOKLUSEJUMS, "aksesuars": ["nav"]}).status_code, 302)
        with self.client.session_transaction() as sesija:
            self.assertEqual(sesija["tels"]["aksesuars"], [])
            sesija["tels"] = {**NOKLUSEJUMS, "aksesuars": "brilles"}
        self.assertIn('data-aksesuars="brilles"', self.client.get("/tels").get_data(as_text=True))

    def test_somas_punkti(self):
        atbildes = izveleties_tipam("canva")
        b = aprekinat_punktus(atbildes)
        a = aprekinat_punktus(atbildes, ["canva", "idejas", "piga"])
        self.assertEqual(sum(a.values()), 23)
        self.assertEqual(a["canva"], b["canva"] + 1)
        self.assertEqual(a["socialais"], b["socialais"])

    def test_atbilzu_foto(self):
        # Katram no 42 variantiem jābūt foto klasei, visiem četriem režģiem jābūt pieejamiem.
        css = Path(__file__).with_name("static").joinpath("foto.css").read_text(encoding="utf-8")
        self.sagatavot_speletaju()
        skaits = 0
        for q in JAUTAJUMI:
            lapa = self.client.get(f"/jautajums/{q['id']}").get_data(as_text=True)
            for a in q["atbildes"]:
                klase = f"foto-{q['id']}-{a['id']}"
                self.assertIn(klase, lapa)
                self.assertIn(f".{klase} {{ background-position:", css)
                skaits += 1
            self.client.post(f"/jautajums/{q['id']}", data={"atbilde": q["atbildes"][0]["id"]})
        self.assertEqual(skaits, 42)
        for i in range(1, 5):
            with self.client.get(f"/static/foto/{i}.webp") as file:
                self.assertEqual(file.status_code, 200)
                self.assertEqual(file.mimetype, "image/webp")

    def test_personalizetas_ainas(self):
        # Ikviens no 42 variantiem saņem īsto sesijas tēlu un ainas identifikatoru.
        t = {**NOKLUSEJUMS_ZENAM, "mati": "roza",
             "frizura": "cirtas", "apgerbs": "uzvalks", "aksesuars": ["brilles", "soma", "kamera"]}
        self.client.post("/sakt")
        self.client.post("/tels", data=t)
        self.client.post("/soma", data={"prieksmets": ["canva", "idejas", "socialais"]})
        ainu_kods = Path(__file__).with_name("static").joinpath("jautajumu_ainas.js").read_text(encoding="utf-8")
        kodi = set(re.findall(r'"(\d+-\d+)":\[', ainu_kods))
        gaiditie = {f"{q['id']}-{a['id']}" for q in JAUTAJUMI for a in q["atbildes"]}
        self.assertEqual(kodi, gaiditie)
        self.assertEqual(len(kodi), 42)
        for q in JAUTAJUMI:
            lapa = self.client.get(f"/jautajums/{q['id']}").get_data(as_text=True)
            tels_html = re.search(r"data-tels='([^']+)'", lapa)
            self.assertIsNotNone(tels_html)
            self.assertEqual(json.loads(unescape(tels_html.group(1))), t)
            for a in q["atbildes"]:
                self.assertIn(f'data-aina="{q["id"]}-{a["id"]}"', lapa)
            self.client.post(f"/jautajums/{q['id']}", data={"atbilde": q["atbildes"][0]["id"]})
        # Arī kļūdainas atbildes gadījumā tiek padots pareizais tēls.
        kluda = self.client.post("/jautajums/1", data={"atbilde": "999"})
        self.assertEqual(kluda.status_code, 400)
        self.assertIn('data-tels=', kluda.get_data(as_text=True))
        with self.client.get("/static/ainas/vides.webp") as file:
            self.assertEqual(file.status_code, 200)
            self.assertEqual(file.mimetype, "image/webp")

    def test_dazadi_speletaji(self):
        otrs = app.test_client()
        self.sagatavot_speletaju()
        self.sagatavot_speletaju(otrs)
        self.client.post("/jautajums/1", data={"atbilde": 1})
        with otrs.session_transaction() as sesija:
            self.assertEqual(sesija["atbildes"], {})


if __name__ == "__main__":
    unittest.main()

