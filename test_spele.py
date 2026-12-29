"""Punktu loģikas un Flask maršrutu pārbaudes (python -m unittest -v)."""
from collections import Counter
import itertools
import unittest

from app import app
from logika import JAUTAJUMI, TIPI, aprekinat_punktus, lideri


def izveleties_tipam(tips):
    return {str(q["id"]): next((a["id"] for a in q["atbildes"] if a["tips"] == tips),
                               q["atbildes"][0]["id"]) for q in JAUTAJUMI}


class SpelesTests(unittest.TestCase):
    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()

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
        self.client.post("/sakt")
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
        self.assertTrue(self.client.get("/rezultats").location.endswith("/jautajums/1"))

    def test_nederiga_atbilde_un_jautajumu_izlaisana(self):
        self.client.post("/sakt")
        self.assertEqual(self.client.post("/jautajums/1", data={"atbilde": "999"}).status_code, 400)
        self.assertEqual(self.client.post("/jautajums/1", data={}).status_code, 400)
        self.assertTrue(self.client.get("/jautajums/5").location.endswith("/jautajums/1"))

    def test_atgriesanas_un_atbildes_maina(self):
        self.client.post("/sakt")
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
        with self.client.session_transaction() as sesija:
            sesija["atbildes"] = atbildes
        self.assertIn("Kura frāze", self.client.get("/rezultats").get_data(as_text=True))
        self.assertEqual(self.client.post("/rezultats", data={"tips": "neeksiste"}).status_code, 400)
        rezultats = self.client.post("/rezultats", data={"tips": vienadi[0]}, follow_redirects=True)
        self.assertIn(TIPI[vienadi[0]]["nosaukums"], rezultats.get_data(as_text=True))

    def test_dazadi_speletaji(self):
        otrs = app.test_client()
        self.client.post("/sakt")
        otrs.post("/sakt")
        self.client.post("/jautajums/1", data={"atbilde": 1})
        with otrs.session_transaction() as sesija:
            self.assertEqual(sesija["atbildes"], {})


if __name__ == "__main__":
    unittest.main()
