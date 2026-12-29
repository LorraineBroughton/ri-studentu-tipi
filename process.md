# Izstrādes procesa žurnāls

Šeit dokumentēšu projekta izstrādes posmus, pieņemtos lēmumus, testēšanu, kļūdas un uzlabojumus. Ierakstus papildināšu darba gaitā.

## 1. posms – idejas izvēle (29.12.2026.)

### Uzdevums

Kursā „Datorzinātnes un programmēšanas pamati sociālo zinātņu studentiem” jāizstrādā individuāla aplikācija Python valodā. Tai jābūt saistītai ar radošajām industrijām vai personīgajām interesēm. Aizstāvēšanā jāspēj izskaidrot, kur atrodas interfeiss un kā darbojas aplikācijas loģika.

### Ideju attīstība

Sākotnēji kopā ar MI apspriedu vairākas aplikācijas idejas, piemēram, pasākumu organizēšanas spēli, radošo izaicinājumu ģeneratoru un studentu dzīves simulatoru. Vēlējos, lai aplikācija būtu smieklīga un interaktīva, lai to būtu interesanti izmēģināt pašiem kursabiedriem.

Izvēlējos ideju par RI studenta personības testu. Ierosināju to papildināt ar tēla izveidi. Man pašai bērnībā patika spēlēt tēlu ģērbšanas spēles, tāpēc izvēlējos 2000. gadu datorspēļu estētiku. Kopā ar MI attīstīju ieceri: tēla veidošana, studenta somas sakārtošana, lēmumu pieņemšana ikdienas situācijās un personalizēts gala rezultāts.

No vairākiem nosaukuma variantiem izvēlējos „Kāds RI studentu tips esi tu?”. Vēlos, lai spēle, teksti un dokumentācija būtu latviešu valodā.

### Pieņemtie lēmumi

- Spēle paredzēta galvenokārt RI studentiem.
- Lietotāja izvēles ietekmēs gala rezultātu; konkrētu punktu sistēmu vēl izstrādāsim.
- Vizuālajā stilā izmantosim 2000. gadu spēļu iedvesmotu, oriģinālu noformējumu.
- Izstrādāsim pakāpeniski, sākot ar vienkāršu darbojošos prototipu.
- GitHub repozitorijā glabāsim kodu, dokumentāciju un MI sarunu pierakstus.
- Repozitorijs tika izveidots un sākotnēji bija privāts. Pēc piekļuves problēmas izvēlējos to padarīt publisku. Publiskajā repozitorijā neglabāsim paroles, piekļuves atslēgas, sensitīvu informāciju vai identificējamus citu studentu rezultātus.

### Izskatītās platformas

Colab šim projektam nešķita piemērots kā pastāvīgi pieejamas tīmekļa spēles vide. Apspriedām GitHub Codespaces (koda rakstīšanai un testēšanai), Flask un Vercel (Python tīmekļa lietotnes izveidei un publicēšanai) un Supabase (datu glabāšanai, ja tā būs nepieciešama). Apsvērām arī Streamlit Community Cloud. Gala tehniskais risinājums vēl nav apstiprināts.

### MI izmantošana

MI palīdzēja ģenerēt idejas, salīdzināt platformas, izdomāt iespējamas spēles funkcijas, strukturēt izstrādes posmus un sagatavot sākotnējo dokumentāciju. Es izvēlējos tēmu, spēles formātu, vizuālo stilistiku, valodu un nosaukumu.

[Idejas attīstības sarunas pieraksts](AI/01_idejas_attistiba.md)

### Rezultāts

Izvēlēta projekta tēma un izveidots repozitorijs ar sākotnējo dokumentāciju. Kods vēl nav rakstīts, aplikācijas funkcijas nav testētas.

## 2. posms – spēles satura izstrāde (29.12.2026.)

### Pieņemtie lēmumi un labojumi

- Pārveidojām studentu tipu nosaukumus, lai tie skanētu latviskāk, personīgāk un humoristiskāk. Pievienojām Akadēmijas sociālo tauriņu, bet Kafejnīcu iemītnieku aizstājām ar Pigas karali. Plkst. 23.59 leģendas aprakstu papildinājām ar enerģijas dzēriena detaļu.
- Samazinājām sākotnēji plānoto jautājumu skaitu līdz desmit, lai spēlētājiem neapniktu tests. Astoņiem jautājumiem ir četras atbildes, diviem – piecas.
- Pārskatījām atbildes, ņemot vērā reālo pirmā kursa RI studentu ikdienu. Atmetām jautājumu, kas pieņēma, ka visi raksta kursa čatā. Atbildes par filmu veidošanu un regulāru pasākumu plānošanu pielāgojām studentu faktiskajai pieredzei.
- Sākotnējā punktu sistēmā katra atbilde piešķir divus punktus atbilstošajam tipam. Dokumentācijas sagatavošanas laikā pārbaudījām, ka katrs tips pārstāvēts vienādi – sešās atbildēs. Ja ir vienāds lielākais punktu skaits, plānots papildu izšķirošais jautājums.
- Ierosināju katrai atbildei pievienot fotoattēlu, lai spēlētājiem būtu mazāk jālasa. Plānojam apvienot 2000. gadu digitālās kameras noskaņu ar īsiem atbilžu parakstiem. Šis papildinājums paredzēts pēc pirmā funkcionālā prototipa.

### MI izmantošana

MI piedāvāja studentu tipus, aprakstus, jautājumus un punktu struktūru. Es izvēlējos un laboju nosaukumus, ierosināju pievienot Pigas karali un sociālo tauriņu, samazināju jautājumu skaitu un precizēju to formulējumus, balstoties uz mūsu studiju ikdienu. Tāpat ierosināju atbilžu fotoattēlus.

### Rezultāts

Apstiprināti septiņi studentu tipi un 10 jautājumi ar 42 atbilžu variantiem. Aplikācijas kods, attēli un darbības testi vēl nav izstrādāti.

- [Apstiprinātais spēles saturs](speles_saturs.md)
- [MI sarunas pieraksts par spēles satura izstrādi](AI/02_speles_satura_izstrade.md)

## 3. posms – izstrādes vides izvēle un V1 prototips (29.12.2026.)

### Tehniskais risinājums

Izvēlējāmies GitHub Codespaces, Flask (Python) un HTML/CSS. Aplikāciju plānots publicēt Vercel; pēc publicēšanas izveidosim QR kodu, ko kursabiedri varēs noskenēt prezentācijas laikā. Datubāze pirmajai versijai nav nepieciešama. Es izveidoju Codespaces un atvēru projekta failus un termināli.

### V1 izveide

MI izveidoja Python lietotni, kurā iespējams sākt spēli, secīgi atbildēt uz visiem 10 jautājumiem, atgriezties un mainīt atbildes, saņemt vienu no septiņiem studentu tipiem vai atbildēt uz papildu jautājumu vienāda rezultāta gadījumā. Punktu skaitīšana notiek atsevišķā Python failā, bet HTML un CSS atbild par vizuālo interfeisu. Katram spēlētājam ir atsevišķa Flask sesija.

No apstiprinātās spēles satura dokumentācijas izveidojām JSON datu failu. Katras atbildes pilnais un īsais variants ir saglabāts, bet V1 interfeisā izmantojam īso variantu.

### Pārbaudes

MI palaida `python -m unittest -v` izolētā izstrādes vidē; visas 7 pārbaudes bija veiksmīgas. Tika pārbaudīts jautājumu skaits un atbilžu līdzsvars (katram tipam 6 atbildes), iespēja sasniegt visus 7 tipus, pilna spēles gaita, nederīgas atbildes un jautājumu izlaišana, iepriekšējās atbildes maiņa, vienāda rezultāta risināšana un atsevišķu spēlētāju sesijas. Vizuāla automatizētā pārlūka pārbaude neizdevās, jo testēšanas vidē nebija pilnībā uzstādīts Chromium. Tas nav konstatēts lietotnes darbības defekts, bet interfeiss vēl jāpārbauda Codespaces pārlūkprogrammā.

### Rezultāts

V1 kods sagatavots un automātiski pārbaudīts. Nākamais solis ir palaist lietotni Codespaces, pašai izspēlēt spēli un novērtēt rezultātu. Tēla izveide, somas sadaļa, fotoattēli un personalizēta vizuālā kartīte pagaidām nav realizēti. Publiska Vercel mājaslapa vēl nav izveidota.

[MI sarunas pieraksts: pirmā prototipa izveide](AI/03_pirma_versija.md)

## 4. posms – pirmā prototipa izmēģināšana un V2.1 (29.12.2026.)

### Pirmās versijas izmēģināšana

Codespaces terminālī izpildīju `git pull`, `python -m pip install -r requirements.txt` un `python app.py`. Aplikācija veiksmīgi atvērās. Terminālī Flask parādīja brīdinājumu par izstrādes serveri; noskaidrojām, ka tā nav kļūda. Izmēģināju spēli un norādīju, ka esošais aplikācijas formāts man patīk, tāpēc to saglabāsim un papildināsim.

### V2.1 izmaiņas

- Pirms 10 jautājumiem pievienota tēla izveides sadaļa ar izvēlēm: ādas tonis, frizūra, matu krāsa, apģērbs, apavi un aksesuārs. Lietotājs var ievadīt arī vārdu vai iesauku (nav obligāti). Izveides priekšskatījumu maina neliels JavaScript skripts, bet izvēļu pārbaudi un saglabāšanu nodrošina Python/Flask. Tēla izskats neietekmē punktus.
- Pievienota somas sadaļa, kurā no 7 priekšmetiem jāizvēlas tieši trīs. Katrs priekšmets dod vienu papildpunktu saistītajam tipam. Kopā ar atbildēm iespējami 23 punkti.
- Gala rezultātā redzams izveidotais tēls, izvēlētais vārds, somas saturs, studenta tips, humoristiskais apraksts un superspēja.
- Saglabājām desmit apstiprinātos jautājumus un īsos atbilžu tekstus, punktu pamatloģiku un V1 navigācijas/krāsu stilu.

### Pārbaudes

`python -m unittest -v`: visas 9 pārbaudes veiksmīgas. Papildus V1 pārbaudēm pārbaudīta tēla izvēļu validācija, obligāta trīs atšķirīgu somas priekšmetu izvēle, nepareizu priekšmetu noraidīšana un somas papildpunkti. Jaunais interfeiss vēl jāpārbauda Codespaces pārlūkprogrammā. Fotoattēli tiks pievienoti atsevišķā vizuālās izstrādes solī.

[MI sarunas pieraksts par V2.1](AI/04_tels_un_soma.md)

## 5. posms – atbilžu fotoattēlu kartītes (29.12.2026.)

Izmantojot MI attēlu ģenerēšanu, sagatavojām 42 oriģinālus ilustratīvus fotoattēlus, kas attēlo apstiprinātās atbildes un atgādina 2000. gadu digitālās kameras fotogrāfijas. Tie neataino īstus kursabiedrus. Lai nav jāpārvalda 42 atsevišķi faili, attēlus glabājam četros režģos un CSS nosaka, kuru režģa šūnu parādīt katrā kartītē. Saglabājām visus jautājumus un atbildes, kā arī līdzšinējo izkārtojumu. Attēli palīdz orientēties atbildēs, bet neietekmē Python punktu loģiku.

Pārbaudījām, ka foto klase ir katrai no 42 atbildēm, visi četri PNG faili tiek korekti pasniegti ar Flask un iepriekšējās darbības pārbaudes joprojām ir veiksmīgas. Kopā: desmit automātiskās pārbaudes. Pilns vizuālais izmēģinājums datorā un telefonā vēl jāveic Codespaces.

[MI sarunas pieraksts par V2.2](AI/05_fotoatteli.md)

## 6. posms – garderobes un attēlu pārveide (29.12.2026.)

### Studentes atsauksmes

V2 tēlu izveides sadaļa veiksmīgi atvērās Codespaces. Taču, apskatot nelielo, vienkāršo CSS tēlu, secināju, ka vēlos tuvoties bērnības 2000. gadu ģērbšanas spēļu estētikai. Kā vizuālu atsauci parādīju šāda laika spēles piemēru. Vēlējos, lai var izvēlēties meitenes vai zēna tēlu, un ierosināju fotoattēlus jautājumos aizstāt ar grafiskām ilustrācijām, lai viss ir vienotā stilā.

### V3 uzlabojumi

- Izstrādāts oriģināls divdimensionāls Canvas modes tēla zīmējums ar izstieptāku siluetu un vairākām atsevišķām zīmējuma kārtām: mati, ķermenis, apģērbs, apavi, aksesuāri.
- Pievienota izvēle „Meitene” vai „Zēns”. Izvēles tiek pārbaudītas Python, saglabātas Flask sesijā un atveidotas gan garderobē, gan gala kartītē. Tēla izskats, tostarp dzimuma izvēle, neietekmē punktus.
- Nolaižamās izvēlnes aizstātas ar vizuālām kartītēm un četrām garderobes cilnēm. Matiem, apģērbam, apaviem un aksesuāriem var apskatīt priekšskatījumus, ādas un matu krāsām – krāsu paraugus. Abi tēli var izvēlēties visas garderobes iespējas.
- Saglabājām iepriekšējo violeto interfeisu un spēles loģiku. 42 fotoattēlus aizstājām ar jaunām MI ģenerētām oriģinālām ilustrācijām, kas veidotas vienotā retro modes spēļu noskaņā. Attēlus glabājam WebP formātā, lai ātrāk ielādētos telefonos. V2 fotoattēli pieejami repozitorija versiju vēsturē.

### Pārbaudes

Vienpadsmit Python/Flask automātiskās pārbaudes veiksmīgas. Jaunā pārbaude apstiprina abu tēlu izvēļu pieņemšanu un atveidi rezultātā un nederīgas izvēles noraidīšanu. Attēlu pārbaude apstiprina visas 42 atbilžu klases un četru WebP failu pieejamību. Jauno Canvas tēlu zīmējumu pārbaudījām atsevišķi ar vairākiem vizuāliem paraugiem; pilna interfeisa pārbaude datorā un telefonā vēl jāveic Codespaces.

[MI sarunas pieraksts par V3](AI/06_garderobe_un_ilustracijas.md)

## 7. posms – personalizētas atbilžu ainas (29.12.2026.)

### Studentes atsauksmes

V3 tēla veidošanas sadaļu apstiprināju un lūdzu to vairs nemainīt. Ierosināju, lai jautājumu ilustrācijās parādās tieši spēlētāja izveidotais tēls, kas veic atbildē aprakstīto darbību. Citādi tēla izveide spēlē šķiet atrauta no pārējās pieredzes.

### V4 uzlabojums

Izmantojām jau esošo Canvas tēla zīmēšanas funkciju, nemainot garderobi. Flask padod spēlētāja saglabātās tēla izvēles jautājuma HTML, un jaunais JavaScript fails saliek attiecīgajā ainā tēlu, fonu un ar darbību saistītus priekšmetus. Ar MI ģenerētas 12 ilustrētas vides vienā WebP failā, piemēram, akadēmijas gaitenis, lekciju telpa, bibliotēka, kafejnīca un teātra aizkulises. Katram no 42 variantiem definēta atšķirīga aina; tēls tiek kombinēts ar vidi, nelielām pozu izmaiņām un grafiskiem priekšmetiem. Tās ir stilizētas spēles ainas, nevis animācijas. Ja ilgi ielādējas fons, tēls tiek uzzīmēts uz vienkāršas skatuves; bez JavaScript paliek V3 rezerves ilustrācijas.

### Pārbaudes

12 Python/Flask automātiskās pārbaudes veiksmīgas. Jaunā pārbaude apstiprina, ka katrā jautājumā tiek padotas attiecīgās sesijas tēla izvēles, visi 42 ainu identifikatori atbilst apstiprinātajiem jautājumiem un fona fails ir pieejams. Atsevišķā Canvas zīmēšanas testā pārbaudījām 42 ainas ar diviem atšķirīgiem tēliem; katrā aina attēla rezultāts mainījās atbilstoši tēlam, visas 42 ainas bija atšķirīgas, strādāja arī vienkāršotais fons. Garderobes avota faili nav mainīti. Pilns V4 vizuālais izmēģinājums pārlūkā vēl jāveic pašai.

[MI sarunas pieraksts par V4](AI/07_personalizetas_ainas.md)

## 8. posms – apģērba pielāgošana un vairāki aksesuāri (29.12.2026.)

### Studentes atsauksmes

V4 personalizētās jautājumu ilustrācijas apstiprināju. Rezultāta tēla zīmējumā pamanīju, ka apģērbs vizuāli nedaudz nobīdās, roku novietojums nav dabisks un bikses ne vienmēr precīzi nosedz kājas. Ierosināju pielabot piegulumu un ļaut vienlaikus izvēlēties divus vai trīs aksesuārus.

### V5 uzlabojums

Pārzīmējām roku, kāju, apģērba un apavu kontūras ap kopīgu simetrijas asi. Bikses nosedz kājas, piedurknes seko roku formai, džemperim, žaketei un džinsa jakai pievienotas piegulošas garās piedurknes; soma novietota atbilstošāk plecam. Atļauts izvēlēties līdz trim dažādiem aksesuāriem, arī nevienu. Garderobes kartītes aksesuāru sadaļā darbojas kā atzīmējamas izvēles ar skaitītāju; Python pārbauda izvēļu skaitu un saglabā tās sarakstā. Tas pats tēls ar visiem izvēlētajiem aksesuāriem tiek izmantots jautājumu ainās un rezultātā. Iepriekšējo sesiju viens aksesuārs tiek pārveidots par sarakstu. Jautājumi, foni, atbildes, punktu loģika un somas izvēles nav mainītas.

### Pārbaudes

14 Python/Flask pārbaudes veiksmīgas. Papildu testi pārbauda 0–3 aksesuāru izvēli, nederīgas vai atkārtotas izvēles, četru aksesuāru noraidīšanu, iepriekšējās sesijas atbalstu un izvēļu saglabāšanu līdz rezultātam. Canvas zīmējumus pārbaudījām ar vairākām apģērbu un aksesuāru kombinācijām; V5 vēl jāizmēģina Codespaces pārlūkā.

[MI sarunas pieraksts par V5](AI/08_apgerbs_un_aksesuari.md)

## 9. posms – roku pozas jautājumu ainās (29.12.2026.)

### Studentes atsauksmes

V5 apģērba izskatu apstiprināju. Lasīšanas ainās pamanīju, ka rokas pie galda malas izskatījās atdalītas no pleciem, bet sabiedriskajā transportā tēlam vienlaikus bija nolaistas rokas un atsevišķas plaukstas pie grāmatas.

### V6 uzlabojums

Problēma radās, jo ainas priekšmetu turēšanai tika zīmētas papildu rokas virs sākotnējā tēla. Tēla zīmēšanas funkcijai pievienojām iespēju pēc vajadzības neattēlot vienu vai abas sākotnējās rokas un piedurknes. Ainas zīmēšanas funkcija attēlo pozu ar savienotu plecu, elkoni, plaukstas locītavu un plaukstu; apakšdelma un priekšmeta slāņu secība nodrošina, ka tēls var turēt grāmatu, telefonu, lapu vai strādāt pie datora. Pozas izmanto izvēlētā tēla ādas toni un apģērbu. Garderobes un rezultāta tēla sākotnējais zīmējums, foni, saturs un Python punktu loģika nav mainīti.

### Pārbaudes

Visas 14 Python/Flask pārbaudes veiksmīgas. JavaScript sintakse pārbaudīta, 42 ainas atveidotas ar diviem atšķirīgiem tēliem, salīdzināts garderobes tēla zīmējums pirms un pēc uzlabojuma (nemainīgs). Vizuāli pārbaudīti lasīšanas un vairāku citu pozu paraugi. Pilna V6 pārbaude Codespaces datorā un telefonā vēl jāveic.

[MI sarunas pieraksts par V6](AI/09_roku_pozas.md)

## 10. posms – atšķirīgas zēnu garderobes iespējas (29.12.2026.)

### Studentes atsauksmes

V6 roku pozas apstiprināju. Pamanīju, ka abu tēlu frizūru un apģērbu izvēles sakrīt, tāpēc ierosināju izveidot zēniem atšķirīgu garderobi.

### V7 uzlabojums

Python failā `tels.py` definētas atsevišķas zēnu frizūru un apģērbu izvēles. Zēnam piecas frizūras un seši apģērba komplekti, tostarp hūdijs ar cargo biksēm, T-krekls ar džinsiem, krekls virs T-krekla, bomberjaka, uzvalks un treniņtērps. Meitenes izvēles nav mainītas. Ādas toņi, matu krāsas, apavi un aksesuāri ir kopīgi. Pārslēdzot tēlu, pārlūkprogramma parāda attiecīgās garderobes kartītes, atceras katra tēla izvēli un nosūta tikai aktīvā tēla datus. Python nepieņem otram tēlam paredzētus frizūru vai apģērbu identifikatorus. Veca zēna tēla sesija tiek pielāgota līdzīgajai jaunajai izvēlei. Vienota apģērbu palete nodrošina pareizu piedurkņu krāsu arī jautājumu ainās.

### Pārbaudes

17 Python/Flask testi veiksmīgi, tostarp katra jaunā komplekta un frizūras kombinācijas saglabāšana, nederīgu izvēļu noraidīšana, formas aktīvo lauku pārbaude un vecas sesijas pielāgošana. Canvas pārbaudē salīdzinātas 24 iepriekšējās meiteņu frizūru un apģērba kombinācijas (nemainīgas), atveidotas 30 zēnu kombinācijas un 252 jautājumu ainas (42 ainas ar katru no sešiem jaunajiem komplektiem). Pārlūka automātisko pārbaudi lokāli nevarēja palaist; V7 vizuālais izmēģinājums Codespaces vēl jāveic.

[MI sarunas pieraksts par V7](AI/10_zenu_garderobe.md)

## Nākamie darbi

- [x] Izvēlēties tēmu un nosaukumu.
- [x] Izveidot GitHub repozitoriju.
- [x] Dokumentēt idejas attīstību.
- [x] Izveidot spēles jautājumus un atbilžu variantus.
- [x] Precizēt studentu tipus un punktu piešķiršanas principu.
- [x] Izvēlēties un sagatavot programmēšanas vidi.
- [x] Izstrādāt pirmo Python prototipu.
- [x] Veikt V1 automātiskās pārbaudes.
- [x] Izmēģināt prototipu Codespaces pārlūkprogrammā un dokumentēt lietotāja pieredzi.
- [x] Izveidot tēla veidošanas interfeisu, somas sadaļu un gala kartīti.
- [x] Izmēģināt V2 Codespaces un novērtēt izskatu.
- [x] Pievienot meitenes/zēna izvēli, vizuālo garderobi un vienotā stilā ilustrētās atbildes.
- [x] Izmēģināt V3 tēla veidošanas sadaļu un apstiprināt tās izskatu.
- [x] Iesaistīt spēlētāja izveidoto tēlu visās 42 jautājumu ainās.
- [x] Izmēģināt V4 personalizētās jautājumu ilustrācijas un novērtēt tēla piegulumu.
- [x] Pielāgot apģērbu tēlam un ieviest vairāku aksesuāru izvēli.
- [x] Izmēģināt V5 un apstiprināt apģērba piegulumu.
- [x] Izlabot roku pozas personalizētajās jautājumu ainās.
- [x] Izmēģināt V6 un apstiprināt roku uzlabojumu.
- [x] Izveidot zēniem atšķirīgas frizūru un apģērba izvēles.
- [ ] Vizuāli pārbaudīt V7 Codespaces datorā un telefonā.
- [x] Pievienot atbilžu fotoattēlu kartītes.
- [ ] Publicēt gatavo aplikāciju un sagatavoties aizstāvēšanai.

