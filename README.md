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
3. **Sakrāmē savu somu** – izvēlas trīs studijām nepieciešamus priekšmetus; varēsim izmantot šīs izvēles arī punktu sistēmā.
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

Spēlē būs 10 jautājumi. Pilns apstiprinātais saturs un punktu sistēma pieejama [spēles satura dokumentā](speles_saturs.md). Vēlāk plānojam atbilžu kartītes ar fotoattēliem un īsiem parakstiem, iedvesmojoties no 2000. gadu digitālās kameras estētikas.

## Tehniskais plāns

Obligātā programmēšanas valoda ir Python. Darbības loģiku (atbilžu punktu piešķiršanu, rezultātu aprēķinu) nodalīsim no lietotāja interfeisa.

Sākotnēji apsveram Flask (Python) kopā ar HTML un CSS interfeisam, GitHub Codespaces izstrādei un Vercel publicēšanai. Supabase apsvērsim tikai tad, ja būs vajadzīga rezultātu glabāšana datubāzē. Galīgo tehnisko risinājumu izvēlēsimies un pārbaudīsim pirms programmēšanas.

## Izstrādes posmi

- V1: vienkāršs tests ar jautājumiem, punktu sistēmu un rezultātu.
- V2: tēla izveide, somas izvēles, retro interfeiss, atbilžu fotoattēlu kartītes un personalizēta rezultāta kartīte.
- V3: papildu iespējas, piemēram, lejupielādējama kartīte un kopīgā statistika, ja tās būs vajadzīgas un īstenojamas.

Pēc katra posma pārbaudīsim, kas darbojas, un dokumentēsim izmaiņas. Aizstāvēšanā svarīgāka ir izpratne par izstrādes procesu nekā funkciju skaits.

## Dokumentācija

- [Izstrādes procesa žurnāls](process.md)
- [MI sarunas pieraksts: idejas attīstība](AI/01_idejas_attistiba.md)
- [Spēles saturs un punktu sistēma](speles_saturs.md)
- [MI sarunas pieraksts: spēles satura izstrāde](AI/02_speles_satura_izstrade.md)

**Pašreizējais statuss:** izvēlēta tēma, izveidots repozitorijs un apstiprināti septiņi tipi un 10 jautājumi. Spēles kods vēl nav izstrādāts.
