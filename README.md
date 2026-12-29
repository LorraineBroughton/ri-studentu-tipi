# Kāds RI studentu tips esi tu?

Individuālais Python projekts studiju programmā „Radošās industrijas”, kursā „Datorzinātnes un programmēšanas pamati sociālo zinātņu studentiem”.

## Projekta ideja

Vēlos izveidot interaktīvu spēli, kurā radošo industriju (RI) studenti var izveidot savu tēlu, pieņemt lēmumus dažādās studentu ikdienas situācijās un beigās uzzināt, kāds RI studentu tips viņiem atbilst.

Ideja par spēles vizuālo noformējumu radās no manas bērnības pieredzes: man ļoti patika spēlēt tēlu ģērbšanas jeb *dress-up* datorspēles. Vēlos apvienot 2000. gadu datorspēļu estētiku ar humoru par mūsdienu studentu ikdienu. Spēle un tās dokumentācija būs latviešu valodā.

## Mērķis un mērķauditorija

Spēles mērķis ir izklaidējošā veidā parādīt dažādus RI studentu paradumus un radīt sarunas kursabiedru starpā. Galvenā mērķauditorija ir radošo industriju studenti. Rezultāti ir humoristiski un nav zinātnisks personības novērtējums.

## Plānotā spēles norise

1. **Sāc spēli!** – lietotājs atver sākuma ekrānu.
2. **Izveido savu tēlu** – izvēlas tēla izskatu, apģērbu un aksesuārus.
3. **Sakrāmē savu somu** – izvēlas trīs studijām nepieciešamus priekšmetus; katrs priekšmets dod vienu papildpunktu saistītajam tipam.
4. **Izdzīvo studenta ikdienu** – atbild uz jautājumiem, kuros jāizvēlas, kā rīkoties dažādās situācijās.
5. **Kāds RI students esi tu?** – saņem savu studenta tipu un personalizētu kartīti ar izveidoto tēlu.
6. **Spēlē vēlreiz** – iespēja izmēģināt citas izvēles.

Ja būs iespējams, vēlāk pievienosim sadaļu „Iepazīsti savu kursu”, kurā būs redzama anonīma kopējā rezultātu statistika, un iespēju lejupielādēt kartīti.

## Septiņi studentu tipi

- Canva perfekcionists
- Pasākumu dvēsele
- Kultūras gardēdis
- Plkst. 23.59 leģenda
- Pigas karalis
- Ideju vulkāns
- Akadēmijas sociālais tauriņš

Spēlē būs 10 jautājumi. Pilns apstiprinātais saturs un punktu sistēma pieejama [spēles satura dokumentā](speles_saturs.md). Atbilžu kartītēs redzams spēlētāja izveidotais tēls 42 dažādās ainās ar īsiem parakstiem. Ilustrētās vides veidotas ar MI, tēlu un situācijas priekšmetus uzzīmē pārlūkprogrammā.

## Tehniskais plāns

Obligātā programmēšanas valoda ir Python. Darbības loģiku (atbilžu punktu piešķiršanu, rezultātu aprēķinu) nodalīsim no lietotāja interfeisa.

Izvēlētā izstrādes vide ir GitHub Codespaces, aplikācijas ietvars – Flask (Python), interfeisam izmantojam HTML un CSS. Gatavo spēli plānots publicēt Vercel ar publisku saiti, kurai izveidosim QR kodu. Supabase apsvērsim tikai tad, ja būs nepieciešama anonīma kopīgā statistika.

## Kā palaist spēli

GitHub Codespaces terminālī (repozitorija saknes mapē):

```bash
git pull
python -m pip install -r requirements.txt
python app.py
```

Aplikācija darbojas 8000. portā. Codespaces sadaļā **Ports** pie 8000. porta izvēlies **Open in Browser**. Lai apturētu aplikāciju, terminālī nospied Ctrl+C.

Pārbaudes vari palaist ar:

```bash
python -m unittest -v
```

### Koda struktūra

- `app.py` – Flask maršruti, formas un spēlētāja atbilžu saglabāšana sesijā.
- `logika.py` – punktu aprēķins un uzvarētāja/-u noteikšana.
- `speles_dati.json` – septiņi tipi, jautājumi, pilnās un īsās atbildes un saistītie tipi.
- `templates/spele.html` – spēles interfeiss.
- `static/stils.css` – izskats un pielāgošanās ekrāna platumam.
- `requirements.txt` – nepieciešamā Flask bibliotēka.
- `test_spele.py` – septiņpadsmit automātiskās pārbaudes.
- `tels.py` – avatara izvēļu saraksts un pārbaude.
- `templates/tels.html` – tēla un vizuālo garderobes izvēļu HTML elementi.
- `static/lelle.js` – oriģināls slāņains Canvas tēla zīmējums, kas mainās atbilstoši izvēlēm.
- `static/garderobe.css` – garderobes kartīšu un ciļņu stils.
- `static/izvele.js` – tēla priekšskatījums un somas izvēļu skaitītājs pārlūkā.
- `static/foto.css` – atbilžu ilustrāciju stili (CSS fona pozīcijas).
- `static/foto/` – V3 ilustrācijas, kuras saglabātas kā rezerves attēli.
- `static/ainas/vides.webp` – 12 MI radītas ilustrētas vides.
- `static/jautajumu_ainas.js` – savieno sesijas tēlu ar vides attēlu un darbībai atbilstošiem priekšmetiem katrā atbildes kartītē.

Spēles sesija ir atsevišķa katram pārlūkam. Publicējot Vercel, jāiestata stabila slepenā vides mainīgā `SECRET_KEY` vērtība; to neglabājam repozitorijā.

## Izstrādes posmi

- V1: vienkāršs tests ar jautājumiem, punktu sistēmu un rezultātu (izstrādāts; automātiskās pārbaudes izturētas).
- V2.1: tēla izveide, somas izvēles, retro interfeiss un personalizēta rezultāta kartīte (izstrādāts; automātiskās pārbaudes izturētas).
- V2.2: 42 atbilžu fotoattēlu kartītes (izstrādāts; automātiskās pārbaudes izturētas).
- V3: meitenes un zēna tēls, vizuāla garderobe ar apģērbu kartītēm, garākas modes ilustrācijas proporcijas un 42 grafiskas atbildes (izstrādāts; automātiskās pārbaudes izturētas).
- V4: spēlētāja izveidotais tēls 42 personalizētās jautājumu ainās; tēla veidošanas sadaļa un punktu loģika nemainīta (izstrādāts; automātiskās pārbaudes izturētas).
- V5: uzlabots apģērba piegulums un roku novietojums abiem tēliem, iespējams izvēlēties 0–3 dažādus aksesuārus vienlaikus.
- V6: savienotas roku pozas personalizētajās jautājumu ainās, bez dubultām rokām; garderobes un rezultāta tēls nemainīts.
- V7: atsevišķa zēnu garderobe ar piecām frizūrām un sešiem apģērba komplektiem; meiteņu garderobe saglabāta.
- V8: papildu iespējas, ja tās būs vajadzīgas un īstenojamas.

Pēc katra posma pārbaudīsim, kas darbojas, un dokumentēsim izmaiņas. Aizstāvēšanā svarīgāka ir izpratne par izstrādes procesu nekā funkciju skaits.

## Dokumentācija

- [Izstrādes procesa žurnāls](process.md)
- [MI sarunas pieraksts: idejas attīstība](AI/01_idejas_attistiba.md)
- [Spēles saturs un punktu sistēma](speles_saturs.md)
- [MI sarunas pieraksts: spēles satura izstrāde](AI/02_speles_satura_izstrade.md)
- [MI sarunas pieraksts: pirmā Python prototipa izveide](AI/03_pirma_versija.md)

- [MI sarunas pieraksts: tēla un somas sadaļas izveide](AI/04_tels_un_soma.md)

- [MI sarunas pieraksts: atbilžu fotoattēli](AI/05_fotoatteli.md)

- [MI sarunas pieraksts: tēla garderobes un ilustrāciju pārveide](AI/06_garderobe_un_ilustracijas.md)

- [MI sarunas pieraksts: tēls jautājumu ainās](AI/07_personalizetas_ainas.md)

- [MI sarunas pieraksts: tēla piegulums un vairāki aksesuāri](AI/08_apgerbs_un_aksesuari.md)

- [MI sarunas pieraksts: roku pozas jautājumu ainās](AI/09_roku_pozas.md)

- [MI sarunas pieraksts: atsevišķa zēnu garderobe](AI/10_zenu_garderobe.md)

**Pašreizējais statuss:** V1–V6 izmēģinātas Codespaces, V6 roku pozu uzlabojums apstiprināts. V7 izveidota atsevišķa zēnu garderobe un pārbaudīta tās atveide jautājumu ainās. Visas 17 Python/Flask pārbaudes izturētas; V7 vēl jāizmēģina Codespaces pārlūkā. Publicēšana Vercel vēl priekšā.

