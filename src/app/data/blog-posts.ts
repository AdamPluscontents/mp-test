export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  author: string;
  readTime: string;
  tags: string[];
  seoKeywords: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Jak naplánovat nezapomenutelnou dětskou narozeninovou oslavu',
    slug: 'jak-naplat-detskou-narozeninovou-oslavu',
    excerpt: 'Kompletní průvodce plánováním dětské narozeninové party, která potěší nejen oslavence, ale i všechny hosty. Objevte tipy, triky a kreativní nápady.',
    category: 'Tipy & Triky',
    author: 'Petra Nováková',
    date: '15. března 2026',
    readTime: '8 min',
    image: 'figma:asset/c6bfb25fb78fb5edc572f32f9bbcd1e97cab77df.png',
    tags: ['narozeniny', 'dětská party', 'plánování', 'tipy'],
    seoKeywords: ['dětská narozeninová oslava', 'jak naplánovat narozeniny', 'party pro děti', 'narozeninové dekorace'],
    content: `
# Jak naplánovat nezapomenutelnou dětskou narozeninovou oslavu

Plánování dětské narozeninové oslavy může být zábavné i náročné zároveň. S naším komplexním průvodcem vytvoříte nezapomenutelný zážitek pro všechny!

## 1. Začněte s plánováním včas

Ideální je začít s přípravami 4-6 týdnů předem. To vám dá dostatek času na:
- Výběr tématu podle zájmů dítěte
- Rezervaci místa konání
- Objednání dekorací a doplňků
- Nákup dárků pro hosty

## 2. Zvolte dokonalé téma

Téma party by mělo odrážet zájmy oslavence. Mezi nejoblíbenější patří:

**Pro mladší děti (3-6 let):**
- Unicorn Dreams - kouzelný svět jednorožců s pastelovou výzdobou
- Safari Adventure - zvířátka z džungle
- Princess/Prince Party - královská oslava
- Rainbow Party - barevná duhová párty

**Pro starší děti (7-12 let):**
- Superhero Party - oblíbení superhrdinové
- Gaming Party - téma her a technologií
- Sports Party - sportovní tematika
- Science Lab - vědecké experimenty

## 3. Dekorace, které zaujmou

Správná výzdoba vytvoří tu správnou atmosféru:

**Balónky:**
- Klasické latexové balónky v barvách tématu
- Fóliové tvary (čísla, postavičky)
- Balónkové brány nebo sloupy
- Helium balónky jako překvapení

**Stolní výzdoba:**
- Tematické ubrousky a talíře
- Personalizované prostírání
- Konfety a serpentýny
- Středové dekorace

**Prostor:**
- Girlandy a vlaječky
- Papírové květiny a pompomy
- Nápisy a bannery s jménem oslavence
- Foto pozadí pro vzpomínkové fotky

## 4. Zábavní program

Děti potřebují být aktivní! Připravte různorodý program:

**Hry a aktivity:**
- Soutěže s malými cenami
- Kreativní dílny (malování, tvoření)
- Venkovní hry (pokud máte prostor)
- Hudební židle nebo tanec

**Animátor nebo představení:**
- Kouzelník
- Malování na obličej
- Balonkové tvoření
- Interaktivní pohádka

## 5. Občerstvení, které děti milují

Jídlo by mělo být jednoduché, ale zábavné:

**Sladký stůl (Candy Bar):**
- Narozeninový dort jako hlavní hvězda
- Cupcakes a muffiny
- Barevné bonbóny a lentilky
- Cakepops a macarons
- Ovoce na špejlích

**Slané občerstvení:**
- Mini pizza
- Kuřecí nugety
- Zelenina a dip
- Popcorn
- Mini sendviče

**Nápoje:**
- Ovocné šťávy
- Limonády
- Voda s ovocem
- Dětské koktejly (bezalkoholické)

## 6. Nezapomeňte na dárky pro hosty

Malá pozornost na rozloučenou:
- Tematické sáčky s překvapeními
- Malé hračky nebo puzzle
- Sladkosti a bonbóny
- Samolepky a omalovánky
- Mini výtvarné sady

## 7. Bezpečnost především

**Důležité body:**
- Zajistěte dohled dospělých
- Připravte si lékárničku
- Zjistěte si alergie hostů
- Mějte připravený plán B (špatné počasí)
- Kontakty na rodiče všech dětí

## 8. Časový harmonogram

**Příklad 3hodinové oslavy:**
- 0:00-0:20 - Příchod hostů, volná hra
- 0:20-0:40 - První aktivita/hra
- 0:40-1:10 - Občerstvení a dort
- 1:10-1:50 - Hlavní program (animátor/hry)
- 1:50-2:20 - Kreativní aktivita
- 2:20-2:40 - Volná zábava
- 2:40-3:00 - Rozloučení, dárky pro hosty

## 9. Rozpočet a úspora

**Tipy, jak ušetřit:**
- Využijte party balíčky místo nákupu jednotlivých položek
- DIY dekorace z barevného papíru
- Domácí dort místo objednaného
- Oslava doma místo pronájmu sálu
- Vlastní hry místo animátora

**Kde investovat:**
- Kvalitní dekorace (opakovaně použitelné)
- Fotograf nebo dobrý fotokoutek
- Dort od profesionála
- Kvalitní zábava pro děti

## 10. Po oslavě

**Nezapomeňte:**
- Poděkovat hostům za příchod
- Sdílet fotky s rodiči
- Zapsat si poznámky pro příští rok
- Uložit nejhezčí dekorace
- Vytvořit vzpomínkový album

## Závěr

S tímto průvodcem vytvoříte oslavu, na kterou bude vaše dítě vzpomínat celý rok! Nezapomeňte, že nejdůležitější je radost dětí a krásné vzpomínky.

**Potřebujete pomoc s plánováním?** Podívejte se na naše kompletní party balíčky nebo použijte náš interaktivní Party Builder!
    `,
  },
  {
    id: '2',
    title: 'Baby Shower: Kompletní průvodce pro dokonalé vítání miminka',
    slug: 'baby-shower-pruvodce',
    excerpt: 'Zjistěte, jak uspořádat krásnou baby shower, která dojme budoucí maminku i všechny hosty. Tipy na dekorace, hry a občerstvení.',
    category: 'Baby Shower',
    author: 'Lucie Dvořáková',
    date: '12. března 2026',
    readTime: '10 min',
    image: 'figma:asset/fd53bbb25493844ec5a61542fe9bd7434e35bd81.png',
    tags: ['baby shower', 'vítání miminka', 'dekorace', 'průvodce'],
    seoKeywords: ['baby shower', 'vítání miminka', 'baby shower nápady', 'dekorace pro baby shower'],
    content: `
# Baby Shower: Kompletní průvodce pro dokonalé vítání miminka

Baby shower je krásná tradice oslavy budoucího miminka a podpory budoucí maminky. Vytvoříme spolu nezapomenutelnou oslavu plnou lásky!

## Co je Baby Shower?

Baby shower je oslava před narozením miminka, kde se budoucí maminka setkává s blízkými přítelkyněmi a rodinou. Je to čas pro radost, dárky a sdílení očekávání.

## Kdy uspořádat Baby Shower?

**Ideální termín:**
- 6-8 týdnů před termínem porodu
- Druhý trimestr, když už maminka má energii
- Víkend, aby mohlo přijít více hostů
- Délka: 2-3 hodiny

## Výběr tématu a barevného schématu

### Klasická témata:

**Pokud znáte pohlaví:**
- **Pro holčičku:** Růžová, lososová, zlatá
  - Květinové motivy
  - Motýlci a jednorožci
  - Swan party (labutě)
  
- **Pro chlapečka:** Modrá, mint, šedá
  - Medvídci a zvířátka
  - Hvězdičky a měsíček
  - Námořní téma

**Pokud pohlaví neznáte:**
- Žlutá a šedá
- Mint a broskvová
- Duhová pastelová
- Neutrální přírodní tóny

### Moderní témata:
- Oh Baby - minimalistické černobílé
- Welcome Little One - přírodní a rustic
- Twinkle Twinkle Little Star - hvězdičky
- Boho Baby - bohémský styl

## Dekorace které dojmou

### Balónky:
- **Balónková brána** v pastelových barvách
- **Fóliové balónky** ve tvaru BABY
- **Konfetové balónky** s růžovými nebo modrými konfetami
- **Helium balónky** s mráčky

### Stolní výzdoba:
- Pastelové ubrousky a talíře
- Květinové aranžmá jako středové dekorace
- Papírové květiny různých velikostí
- Jmenovky pro hosty
- Dřevěné dekorace (kolíčky, cedulky)

### Speciální doplňky:
- **Guess the Baby Photo** - fotostěna s fotkami hostů jako miminek
- **Wishes for Baby** - kniha přání
- **Diaper Cake** - dort z plenek
- **Fotokoutek** s rekvizitami

## Hry a aktivity pro Baby Shower

### 1. Klasické hry:

**Hádej obvod bříška:**
- Hosté stříhají provázek na odhadovanou velikost
- Nejbližší odhad vyhrává

**Baby Bingo:**
- Bingo kartičky s baby produkty
- Vyškrtávají se při rozbalování dárků

**Jméno pro miminka:**
- Soutěž o nejkreativnější jméno
- Zkratky ze jmen rodičů

### 2. Kreativní aktivity:

**Onesie zdobení:**
- Hosté zdobí body pro miminka
- Textilní barvy a šablony

**Wishes for Baby:**
- Každý napíše přání pro mimino
- Vytvoří se památeční kniha

**Vytvořit časovou kapsli:**
- Dopisy pro budoucí oslavu narozenin

### 3. Moderní hry:

**Hádej písničku:**
- Písničky s "baby" v názvu
- Baby obrázky a hádání celebrit

**Late Night Diaper Messages:**
- Hosté píší vtipné vzkazy na plenky
- Pro unavené noční přebalování

## Občerstvení a dort

### Sladký stůl:

**Hlavní dort:**
- Dvoupatrový s fondánem
- Gender reveal (překvapení pohlaví)
- Cupcake tower
- Naked cake s ovocem

**Sladkosti:**
- Cupcakes s baby ozdobami
- Cake pops v pastelových barvách
- Macarons
- Cookies ve tvaru miminek
- Marshmallow pops

### Slané občerstvení:

**Fingerfood:**
- Mini sendviče
- Wrap roládky
- Sýrový talíř
- Zelenina s dipem
- Quiche

**Nápoje:**
- Bezalkoholické koktejly (maminka nesmí alkohol)
- Limonády s ovocem
- Ovocné smoothie
- Bylinkové čaje
- Prosecco pro ostatní hosty

## Dárky a překvapení

### Co darovat na Baby Shower:

**Praktické dárky:**
- Body a oblečení (větší velikosti!)
- Plenky a hygienické potřeby
- Nosítko nebo šátek na nošení
- Kočárek nebo autosedačka (společný dárek)

**Osobní dárky:**
- Personalizované deky
- Ručně ušité hračky
- Památeční knihy
- Šperky pro maminku

**Zážitkové dárky:**
- Poukaz na masáž
- Baby fotograf
- Doula služby
- Kurz první pomoci pro miminka

### Dárky pro hosty:

- Mini mýdla ve tvaru miminek
- Sáčky se sladkostmi
- Malé sukulenty
- Aromatické svíčky
- Personalizované cedulky s poděkováním

## Plánování rozpočtu

### Základní rozpočet (15-20 hostů):

**Ekonomická varianta (5 000 - 8 000 Kč):**
- Domácí příprava
- DIY dekorace
- Domácí dort
- Jednoduché občerstvení

**Střední varianta (10 000 - 15 000 Kč):**
- Party balíček dekorací
- Objednaný dort
- Catering občerstvení
- Pronájem prostoru

**Luxusní varianta (20 000+ Kč):**
- Kompletní výzdoba
- Profesionální catering
- Fotograf
- Animátor/organizátor
- Premium prostor

## Tipy pro perfektní Baby Shower

### Pro organizátora:

✅ **Začněte plánovat 6-8 týdnů předem**
✅ **Konzultujte s maminkou její preference**
✅ **Vytvořte seznam hostů (obvykle 15-30 lidí)**
✅ **Pošlete pozvánky 3-4 týdny předem**
✅ **Připravte harmonogram akce**
✅ **Mějte plán B (počasí, zdraví)**

### Pro budoucí maminku:

💕 **Užijte si den bez starostí**
💕 **Připravte wish list pro dárky**
💕 **Odpočívejte, když potřebujete**
💕 **Nechte se hýčkat**
💕 **Focte hodně vzpomínek**

## Virtuální Baby Shower

V dnešní době i online oslava může být krásná:

**Technické zajištění:**
- Zoom nebo Google Meet
- Sdílená prezentace
- Online hry
- Virtuální pozadí s tématikou

**Aktivity:**
- Online bingo
- Sdílení rad a tipů
- Virtuální rozbalování dárků
- Společné sledování videí

## Gender Reveal na Baby Shower

Pokud chcete odhalit pohlaví:

**Kreativní způsoby:**
- Dort s barevnou náplní
- Balónek s konfetami
- Barevný kouř
- Scratch cards
- Pinata s barevnými bonbóny

## Závěr

Baby shower je krásná oslava lásky a očekávání. S tímto průvodcem vytvoříte nezapomenutelný zážitek pro budoucí maminku i všechny hosty!

**Potřebujete pomoc s organizací?** Podívejte se na naše baby shower balíčky s kompletní výzdobou!
    `,
  },
  {
    id: '3',
    title: 'Trendy v party dekoracích pro rok 2026',
    slug: 'trendy-party-dekorace-2026',
    excerpt: 'Objevte nejžhavější trendy v party dekoracích pro tento rok. Od udržitelných materiálů po moderní barevné kombinace.',
    category: 'Trendy',
    author: 'Jana Malá',
    date: '8. března 2026',
    readTime: '7 min',
    image: 'figma:asset/d8bc2df2ea356c1f31b247bd19b2cda389278ea1.png',
    tags: ['trendy', 'dekorace', '2026', 'inspirace'],
    seoKeywords: ['party trendy 2026', 'moderní dekorace', 'trendové barvy', 'party dekorace'],
    content: `
# Trendy v party dekoracích pro rok 2026

Rok 2026 přináší vzrušující novinky ve světě party dekorací! Podívejte se na nejžhavější trendy, které promění vaši oslavu v nezapomenutelný zážitek.

## 1. Udržitelnost a eko-friendly materiály

**Trend číslo jedna: Eco-conscious celebrating**

Zelené oslavy jsou in! Lidé stále více dbají na životní prostředí i při pořádání oslav.

**Co je trendy:**
- 🌿 Biodegradovatelné balónky z přírodního latexu
- 🌿 Papírové dekorace místo plastových
- 🌿 Opakovaně použitelné textilní girlandy
- 🌿 Přírodní materiály: dřevo, bavlna, len
- 🌿 Květinové dekorace ze sezónních květin
- 🌿 Recyklované papírové produkty

**DIY eko tipy:**
- Sušené květiny místo čerstvých
- Látkové ubrousky místo papírových
- Skleněné nádobí místo jednorázového
- Dekorace z přírodních materiálů (větvičky, šišky)

## 2. Barevné trendy 2026

### Top barevné palety:

**Pastelové tóny s kontrastem:**
- Levandule + šedá + zlatá
- Broskvová + šalvějová + krémová
- Baby pink + karamelová + bílá

**Odvážné kombinace:**
- Fuchsia + oranžová + fialová
- Smaragdová + zlatá + černá
- Ultraviolet + electric blue + stříbrná

**Zemité tóny (Earthy tones):**
- Terracotta + olivová + krémová
- Hnědá + rezavá + hořčičná
- Písková + šedozelená + přírodní

**Monochrome elegance:**
- All white s různými texturami
- Shades of pink - různé odstíny růžové
- Black & gold luxury

## 3. Balónkové instalace

Balónky zůstávají králem dekorací, ale v nových formách!

**Trendy balónkové dekorace:**

**Organické balónkové brány:**
- Nepravidelné tvary
- Různé velikosti balónků
- Doplněné květinami a zelení
- Chrome a metalické efekty

**Geometrické instalace:**
- Hexagony a jiné geometrické tvary
- Strukturované sloupy
- Moderní minimalistické kompozice

**Stropní instalace:**
- Balónkové mráčky
- Plovoucí kompozice
- Gradientové přechody barev

**Novinky:**
- Boho balónky s třásněmi
- Balónky s LED světýlky
- Konfetové balónky XXL
- Personalizované potisknuté balónky

## 4. Maximalistický přístup

**"More is more" je zpět!**

Po letech minimalismu přichází odvaha:
- Vrstvení textur a vzorů
- Bohatě zdobené prostory
- Mixing různých stylů
- Extravagantní centerpieces
- Oversized dekorace

**Jak na to:**
- Kombinujte různé materiály
- Nebojte se barev
- Přidejte dramatické prvky
- Využijte všechny smysly (vůně, zvuk, vizuál)

## 5. Personalizace a custom prvky

Každá oslava je jedinečná!

**Personalizované prvky:**
- Custom nápisy a bannery
- Fotostěny s rodinými fotkami
- Personalizované cukroví a dort
- Monogramy na všem
- Custom barvy podle přání
- Jmenovky pro každého hosta

**Technologie pomáhá:**
- QR kódy na pozvánky
- Digitální fotokouty s okamžitým sdílením
- Projekce a LED obrazovky
- Interaktivní prvky

## 6. Tematické oslavy "Storytelling"

Vyprávějte příběh skrze dekorace!

**Oblíbená témata 2026:**

**Pro děti:**
- Enchanted Forest (kouzelný les)
- Under the Sea 2.0 (mořský svět)
- Rainbow Magic (duhová magie)
- Space Adventure (vesmír)
- Dinosaur World

**Pro dospělé:**
- Bridgerton inspired (historická elegance)
- Tropical Paradise
- Boho Chic
- Gatsby Glamour
- Festival Vibes

**Pro svatby:**
- Cottagecore aesthetic
- Modern Minimalist
- Garden Romance
- Rustic Elegance
- Celestial Romance (nebeská romance)

## 7. Texturní rozmanitost

Mix textur vytváří hloubku:

**Trendy textury:**
- Sušená pampová tráva
- Sametové povrchy
- Makramé dekorace
- Papírové květiny XXL
- Akrylové a skleněné prvky
- Kovové akcenty (mosaz, měď, zlaté)

## 8. Světelné prvky

Světlo tvoří atmosféru!

**Co svítí v roce 2026:**
- Neonové nápisy (LED, ne klasické neonky)
- Fairy lights všude
- Svíčky v různých výškách
- Lampiony a lucerny
- Barevná LED osvětlení
- Světelné řetězy na balónky

**Tip:**
Kombinujte teplé a studené světlo pro dokonalou atmosféru.

## 9. Flower Power je zpět

Květiny dostávají novou tvář:

**Květinové trendy:**
- **Dried flowers** - sušené květiny jsou in!
- **Pampas grass** - nadýchaná tráva
- **Tropické listy** - monstera, palmy
- **Divoké louky** - přírodní vzhled
- **Oversized květiny** - velké papírové květiny

**Barevné kombinace:**
- Bílá + zelená (klasika)
- Terakota + burgundy
- Pastelové tóny
- Monochrome (jeden odstín)

## 10. Candy Bar & Dessert Table 2.0

Sladký stůl dostává upgrade:

**Nové trendy:**
- Minimalistické dorty s maximálním dopadem
- Donutové zdi
- Dortové instalace na výšku
- Interaktivní candy bar (sami si složte)
- Zdravější alternativy (vegan, bez cukru)

**Prezentace:**
- Různé výšky (stojany na dorty)
- Skleněné kupole
- Mramorové podnosy
- Dřevěné stojánky
- Akrylové displaye

## 11. Fotokoutky a Instagram Wall

Každá oslava potřebuje "instagramovatelné" místo!

**Trendy photo ops:**
- Balónková zeď
- Neonový nápis
- Květinová stěna
- Personalizované pozadí
- Ring light pro perfektní světlo
- Rekvizity a doplňky

**Hashtag:**
Vytvořte vlastní hashtag pro oslavu!

## 12. Minimalistická elegance

Pro milovníky jednoduchosti:

**Méně je více:**
- Neutrální barevná paleta
- Čisté linie
- Kvalita před kvantitou
- Skandinávská estetika
- Japonsky inspirované prvky (Wabi-sabi)

**Klíčové prvky:**
- Bílá + dřevo + zelená
- Geometrické tvary
- Negativní prostor
- Jemné akcenty

## Jak zvolit správný trend?

**Zvažte:**
1. **Typ oslavy** - dětská party vs. svatba
2. **Místo konání** - venku vs. uvnitř
3. **Rozpočet** - některé trendy jsou nákladnější
4. **Osobnost** - co vystihuje vás nebo oslavence?
5. **Sezóna** - přizpůsobte ročnímu období

## Kombinování trendů

Nebojte se míchat!

**Skvělé kombinace:**
- Eco + Boho = Přírodní elegance
- Maximalism + Personalization = Jedinečná extravagance
- Minimalism + Flowers = Jemná sofistikovanost
- Balloons + Lights = Magická atmosféra

## Závěr

Rok 2026 je o odvaze, kreativitě a autenticitě! Vyberte si trendy, které rezonují s vámi a vytvořte oslavu snů.

**Potřebujete pomoc s realizací?** Naše party balíčky obsahují nejaktuálnější trendy a můžete si je přizpůsobit podle svých představ!

---

**Co je váš oblíbený trend?** Podělte se s námi v komentářích! 💕
    `,
  },
  {
    id: '4',
    title: 'Kompletní průvodce balónkovými dekoracemi',
    slug: 'pruvodce-balonkovymi-dekoracemi',
    excerpt: 'Naučte se vše o balónkových dekoracích - od výběru správných balónků až po tvorbu nápaditých balónkových bran a instalací. Balónky nemusí jenom l��tat!',
    category: 'Průvodce',
    author: 'Renata Krňáková',
    date: '5. března 2026',
    readTime: '15 min',
    image: 'figma:asset/3bb3c84cce69c02f68d809487ad6f5705f4e54dd.png',
    tags: ['balónky', 'dekorace', 'helium', 'průvodce', 'ekologie'],
    seoKeywords: ['balónkové dekorace', 'jak nafouknout balónky heliem', 'balónky na oslavu', 'typy balónků', 'latexové balónky'],
    content: `
# Balónky nemusí jenom létat... Přehledný balónkový manuál

Bez balónků to prostě na oslavách nejde! Ale kdo se v nich má vyznat? Latexové, fóliové, jumbo, vázací, transparentní s konfetami, girlandy, bukety, brány. Z toho má jeden hlavu jako... pátrací balón! 

A to je přesně moment pro naši **VELKOU ŠKOLU BALÓNKOVÝCH DEKORACÍ!** Až ji našprtáte, už žádná vaše oslava, narozky, grilovačka, piknik, svatba, firemní akce nebudou jako dřív!

## Druhy balónků

Není balónek jako balónek. Obecně se balónky rozdělují podle materiálu, ze kterého jsou vyrobeny. 

**Současný trend fandí balónkům ekologickým** z přírodního latexu/kaučuku. Na trhu se objevují i varianty ekologických foliových balónků. S ohledem na životní prostředí podporujeme prodej právě těch. 

⚠️ **Nesouhlasíme s hromadným vypouštěním balónků do přírody.** Balónky by měly dělat radost, ne škodit.

### Latexové balónky - ekologická volba

Nejtradičnější jsou balónky **latexové**. Právě těm zatleskají všichni, co myslí ekologicky. Jsou vyrobené z přírodního kaučuku. 

**Výdrž:** Ve vzduchu vydrží přibližně 8 až 10 hodin (jejich stěny jsou propustné a helium z nich uteče dříve než z foliových)

**Co je latex?**
Pod pojmem latexový balónek si mnozí z nás představí nějakou syntetickou látku. Kdepak! Kvalitní balónky jsou vyrobeny ze **100% čistého latexu**, který je biologicky odbouratelný. 

Latex se sbírá z kůry stromů následným zachytáváním latexu. Tento proces je šetrný i vůči stromům, nijak je nepoškozuje.

### Foliové balónky - dlouhá výdrž

Balónky **foliové** jsou vyrobeny z nepropustné folie, a proto vydrží létat déle (nejméně týden) a dají se dofukovat přes samouzavíratelný ventil.

**Výhody:**
- Drží hélium 1–2 týdny
- Opakovaně nafukovatelné
- Perfektní pro dlouhodobé akce
- Dostupné v mnoha tvarech (čísla, písmena, postavičky)

## Tvary latexových balónků

### 1. Klasický kulatý balónek

**Kulatější dekorační balónky** jsou vhodnější do balónkových girland a balónkových dekorací.

### 2. Oválný balónek

**Oválné balónky** se více používají do balónkových buketů (balónkové trsy, které se váží z balónků foukaných heliem).

### 3. Spojovací balónek

**Spojovací balónek** je uzpůsobený k tomu, aby mohlo být svázaných více balónků k sobě. 

**Co s nimi vytvoříte:**
- Balónkového hada
- Balónkové plochy (spojené balónky fixujete mini balónky)
- Velké instalace

### 4. Modelovací balónek

**Modelovací balónek** je úzký a dlouhý. 

⚠️ **Pozor:** Nenafouknete ho pusou, ale pouze balónkovou pumpičkou! 

**Použití:**
- Zvířátka
- Postavičky
- Kytičky
- Kreativní tvary

## Velikosti a plnění balónků

Čeho si u balónků na první pohled určitě všimnete, je jejich tvar a velikost. Obzvláště velikost je důležitá, pokud se rozhodnete foukat balónky heliem.

[BALLOON_SIZE_TABLE]

### Jakou zvolit velikost balónu pro nafukování heliem?

**Minimální velikost:** 23 cm

Balónek o velikosti 23 cm je **nejmenší možný**, který se doporučuje pro náfuk heliem. Balónky menší velikosti už by nelétaly. 

**Doba létání balónku 23 cm:** zhruba 6 hodin
**Tip:** Nafukujte jej v den oslavy!

Pokud chcete, aby vám balónek létal déle:
1. Zvolte větší velikost
2. Ošetřete vnitřek balónu speciálním gelem

## Helium - plyn, který balónky zvedne

**Helium** je bezbarvý, netoxický a nehořlavý plyn, který umožní balónkům bezpečně létat.

[HELIUM_BOTTLE_TABLE]

## Jak nafouknout balónek heliem krok za krokem

### Postup:

1. **Připravte si:** heliovou lahev, balónky a stuhu na zavázání

2. **Otevřete lahev:** 
   - Odstraňte průhledný chránič ventilku
   - Vyšroubujte červené víčko
   - Našroubujte modrý základ ventilku

3. **Nasaďte balónek:**
   - Balónek nasaďte na nástavec
   - Konec balónku podržte
   - Páčku stlačte dolů

4. **Naplňte balónek:**
   - ⚠️ Balónek nepřefukujte!
   - Nafoukněte do pravidelného oválného tvaru

5. **Zavažte:**
   - Balónek sundejte z ventilu
   - Zauzlujte a zavažte stuhou

6. **Uzavřete lahev:**
   - Vyšroubujte ventilek
   - Zkontrolujte, že helium neuniká

## Jak dlouho vydrží balónek nafouknutý?

Přijde na to. Rozhoduje velikost a kvalita balónku, teplota vzduchu, klimatizace apod.

[BALLOON_FLIGHT_TIME_TABLE]

### Speciální gel pro delší výdrž

Existuje **speciální gel Hi-Float!** 

**Jak funguje:**
- Balónek ošetříte gelem zevnitř
- Nafouknete héliem
- Gel zpomaluje únik plynu
- Balónek létá minimálně o 24 hodin déle!

**Cena gelování:** 5 Kč/balónek (při velikosti do 30 cm)

## Důležité tipy a triky

[BALLOON_TEMPERATURE_TABLE]

### ⚡ Statická elektřina

Když se těsně u sebe tetelí opravdu velké množství latexových balónků, občas může kvůli velké dávce statické elektřiny některý balón prasknout.

[BALLOON_SAFETY_TABLE]

**Pro foliové číslice a písmena:**
Přivažte každý znak k samostatnému těžítku. Jinak by se nalepily na strop vodorovně a takový vzkaz by těžko někdo přelouskal!

## Jumbo balónky - velcí krasavci

**Balón jumbo** je vyroben většinou z latexu a na rozdíl od klasických latexových balónků je o dost větší a má krásný kulatý tvar.

**Velikost:** průměr až 1 metr!
**Výdrž:** V dobrých teplotních podmínkách vydrží létat zhruba 2 dny

### Úskalí Jumbo balónků:

❌ Potřebujete velké množství helia
💰 Náplň vás může stát kolem 800 Kč
💰 Oproti klasickým balónkům (30 Kč) je to mnohem dražší

### 💡 Doporučená alternativa:

✅ Balónky nafukovat **vzduchem**
✅ Zavěsit na vlasec do prostoru
✅ Vytvořit dekorace s podstavci

## Balónkové dekorace - tipy pro pokročilé

Balónky mohou být výraznou prostorovou dekorací!

[BALLOON_MENU_GALLERY]

**Co potřebujete:**
- Balónkovou pásku
- Stuhy
- Oboustrannou lepicí pásku
- Kompresor nebo pumpičku
- Dekoratérský grif 😊

### Profesionální instalace

Pokud o sobě víte, že nejste úplně zruční nebo nechcete ztrácet čas, vždy je možnost oslovit naše dekoratérky!

## Speciální použití balónků

### 🎊 Gender Reveal Party

S balónkem a ukrytými **konfetami v barvě růžové nebo modré** můžete po prasknutí odhalit, zda se narodí chlapeček či holčička!

**Překvapení i pro vás:**
1. Doktor vloží tajemství do obálky
2. Přinesete ji do prodejny
3. Odnesete domů neprůhledný balónek
4. Uspořádáte rodinnou party
5. Propíchnete balónek = překvapení! 💙💗

### 🐕 Chodící balónky

**Tzv. chodící balónky** se nafukují heliem a díky speciálnímu těžišti se drží u země ve vzpřímené poloze.

**Jak to funguje:**
- Balónky ve tvaru zvířátek mají nožičky
- Tažením za provázek mohou následovat vaši chůzi
- Skvělá hračka pro děti!

Pokud vaše děti potřebují psího kamaráda, můžete první pokus udělat zrovna s balónkem 😊

### 🎁 Balení do balónku

Do balónku můžete zabalit:
- Plyšáka
- Obálku s penězi
- Malé dárky

**Podmínka:** Dárek se musí vejít do balónu o průměru cca 10-20 cm a nesmí mít ostré hrany.

**Tip:** Velkým překvapením mohou být i peníze ukryté v malých balóncích, které jsou součástí velkého balónku!

## Balónky s potiskem - reklamní poutač

Balónky bývají spojované s významnou událostí nebo reklamou. Pokud na ně někde narazíte, většinou zpozorníte. **Balónkový poutač je zkrátka vždy žádanou upoutávkou!**

### Firemní balónky:

**Minimum:** Od 100 ks
**Cena při 1000 ks:** 3-8 Kč/kus (včetně samotného balónku!)

Čím více balónků potiskneme, tím méně nás balónek stojí.

### Zapůjčení profesionální lahve helia

Heliové lahve pro profesionální použití půjčujeme oproti vratné záloze na základě zápůjční smlouvy. Náfuk ze zapůjčené profesionální lahve vás vyjde **dvakrát levněji**, než kdybyste si balónek nechali nafouknout na party prodejnách. 

**Pro větší akce:**
- Zaškolení personálu
- Závoz a výměna lahve
- Balónky za velkoobchodní ceny

## Balónkové dekorace jsou trend

Kde jsou ty časy, když jsme si balónky spojovali se střenicí! Současný balónkový trend je vidět všude - na oslavách, firemních akcích, dětských párty, na svatbách, na rozlučkách se svobodou, v prodejnách, v restauracích, cukrárnách. 

A trendové jsou zejména:
- 🎨 Balónkové girlandy
- 🎨 Květinové stěny s balónky
- 🎨 Velkoprostorové dekorace
- 🎨 Organické instalace
- 🎨 Personalizované balónkové kompozice

## Balónky umí kouzlit i překvapit

S balónky vytvoříte krásné bukety nebo balónkové postavičky. Balónky jsou překvapením i dekorací na narozeninách i vtipným dárkem. 

**Součástí oslavy může být:**
- Fotopozadí dozdobené balónky
- Balónkové bukety
- Prostorové dekorace s číslem věku oslavence
- Tematické balónkové instalace

## Poraďte se

Jestli jste dočetli až sem a pořád ještě si nejste jistí, jestli právě ten váš vybraný balónek můžete na oslavu použít, kolik do něj spotřebujete helia nebo jak dlouho bude létat - **zeptejte se!** 

Je to trochu věda. A obzvláště velké balony přeci jen stojí nějakou korunu. Rádi vám poradíme!

## Závěr

Balónky jsou mnohem víc než jen létající dekorace! S tímto manuálem už víte vše potřebné pro vytvoření krásných balónkových dekorací.

**Nezapomeňte:**
- Latexové balónky jsou ekologické
- Minimální velikost pro hélium je 23 cm
- Speciální gel prodlouží výdrž balónků
- Ideální teplota je 15-20°C
- Foliové balónky drží déle než latexové
- Balónky nemusí jenom létat - mohou chodit, být dárkem i překvapením!

**Potřebujete balónky a doplňky?** Prohlédněte si náš sortiment a party balíčky s kompletní výbavou! 🎈
    `,
  },
  {
    id: '5',
    title: 'Svatební dekorace: Od rustic po moderní eleganci',
    slug: 'svatebni-dekorace-styly',
    excerpt: 'Průvodce svatebními styly a dekoracemi. Najděte svůj dokonalý svatební styl a naučte se, jak ho realizovat.',
    category: 'Svatby',
    author: 'Tereza Horáková',
    date: '1. března 2026',
    readTime: '15 min',
    image: 'figma:asset/3933d08368141b3ed4ac6a21c80e594450069f54.png',
    tags: ['svatba', 'dekorace', 'styly', 'inspirace'],
    seoKeywords: ['svatební dekorace', 'svatební styly', 'rustic svatba', 'moderní svatba'],
    content: `
# Svatební dekorace: Od rustic po moderní eleganci

Výběr svatebního stylu je jeden z nejdůležitějších kroků při plánování vaší svatby. Pojďme prozkoumat nejoblíbenější styly a jak je realizovat!

## 1. Rustic (Venkovská romantika)

### Charakteristika stylu:

Přírodní, útulný a romantický styl inspirovaný venkovem a přadou.

**Klíčové prvky:**
- 🌾 Přírodní materiály (dřevo, len, juta)
- 🌾 Pastelové a zemité barvy
- 🌾 Vintage doplňky
- 🌾 Polní květiny
- 🌾 Prostá elegance

### Barevná paleta:

**Hlavní barvy:**
- Krémová, béžová, hnědá
- Bílá s přírodním dřevem
- Pastelově růžová
- Šalvějová zelená

**Doplňkové barvy:**
- Rezavá, terakota
- Světle modrá
- Levandule

### Květinové aranžmá:

**Oblíbené květiny:**
- Růže (zahradní, ne velké)
- Pivoňky
- Levandule
- Gypsophila (nevěstičky)
- Polní květiny
- Sušené květiny a trávy

**Styly aranžmá:**
- Volné svazky
- Luční vzhled
- Krajka a juta jako obal
- Dřevěné bedýnky jako vázy

### Stolní výzdoba:

**Prostírání:**
- Lněné či jutové běhouny
- Dřevěné podnosy
- Krajkové detaily

**Centrum stolu:**
- Nízké aranžmá v džbánku
- Svíčky v sklenicích
- Dřevěné pařezy jako podstavce
- Vintage lahve jako vázy

**Nádobí:**
- Porcelán s květinovými vzory
- Skleničky různých druhů (vintage mix)
- Stužky nebo jutový provázek na ubrousky

### Svatební místa:

**Ideální lokace:**
- Stodola nebo farma
- Venkovská zahrada
- Louka s výhledem
- Ranch nebo statek

### Doplňky a detaily:

- Dřevěné cedule
- Staré bedny a košíky
- Krajka všude
- Mason jars
- Vintage nábytok

## 2. Boho (Bohémská elegance)

### Charakteristika stylu:

Volný, umělecký a nekonvenční styl s hippie nádechem.

**Klíčové prvky:**
- ✨ Makramé a textury
- ✨ Pampová tráva
- ✨ Bohaté barvy nebo zemité tóny
- ✨ Volnost a přirozenost
- ✨ Vintage a handmade prvky

### Barevné palety:

**Teplá boho:**
- Rezavá + terracotta + hořčičná
- Zlatá + krémová + korálová

**Neutrální boho:**
- Béžová + bílá + přírodní
- Šalvějová + krémová + šedá

**Barevná boho:**
- Fuchsia + oranžová + tyrkysová
- Burgundy + růžová + zlatá

### Květiny a zeleň:

**Signature elements:**
- Pampová tráva (must-have!)
- Tropické listy (monstera, palmy)
- Sukulenty
- Eukalyptus
- Protea
- Divoké květiny

**Aranžmá:**
- Volné a přirozené
- Asymetrické kompozice
- Sušené elementy
- Velké listové dekorace

### Svatební obřad:

**Boho altar:**
- Kruhová brána s pampou
- Asymetrická brána s květinami
- Makramé pozadí
- Koberce a polštáře

### Stolní dekorace:

**Běhouny:**
- Gauze (gáza) runners
- Makramé table runners
- Přírodní len

**Centerpieces:**
- Pampová tráva v terracotta vázách
- Svíčky různých výšek
- Krystalyy a geody
- Vintage svícny

**Doplňky:**
- Lapače snů
- Peří
- Koberečky pod talíře
- Bylinky jako jmenovky

### Osvětlení:

- Fairy lights všude
- Lampiony a lucerny
- Svíčky v různých výškách
- String lights

## 3. Modern Minimalist (Moderní minimalismus)

### Charakteristika stylu:

Čistý, jednoduchý a sofistikovaný s důrazem na kvalitu před kvantitou.

**Klíčové prvky:**
- ⚪ Čisté linie
- ⚪ Neutrální paleta
- ⚪ Geometrické tvary
- ⚪ Negative space
- ⚪ Luxusní materiály

### Barevné palety:

**Klasická:**
- Bílá + černá + zlatá
- All white s texturami
- Šedá + bílá + stříbrná

**Moderní:**
- Béžová + terracotta + bílá
- Šalvějová + bílá + mosaz
- Nude tóny

### Květiny:

**Méně je více:**
- Monochrome aranžmá
- Jeden typ květin
- Architekt struktury
- Negativní prostor

**Oblíbené květiny:**
- Kaly (calla lilies)
- Orchideje
- Bílé růže
- Zelená filler, ne jiné květiny

### Stolní dekorace:

**Styl:**
- Clean and simple
- Jednoduché středové dekorace
- Kvalitní materiály
- Geometrické vázy

**Nádobí:**
- Minimalistický porcelán
- Moderní sklo
- Matné povrchy
- Luxusní příbory (černé, zlaté)

**Jmenovky:**
- Akrylové desky
- Mramorové plakety
- Jednoduché kaligrafie
- Geometrické držáky

### Svatební dort:

- Jednovrstvý nebo naked cake
- Minimalistická dekorace
- Geometrické tvary
- Jednobarevný design

## 4. Garden Romance (Zahradní romantika)

### Charakteristika stylu:

Příroda, květiny a romantická atmosféra zahrady.

**Klíčové prvky:**
- 🌸 Hojnost květin
- 🌸 Přírodní prostředí
- 🌸 Pastelové barvy
- 🌸 Jemnost a elegance
- 🌸 Venkovní setting

### Barevné palety:

**Jarní:**
- Růžová + levandule + bílá
- Broskvová + krémová + zelená

**Letní:**
- Korálová + zlatá + zelená
- Žlutá + bílá + růžová

**Podzimní:**
- Burgundy + rezavá + zlatá
- Oranžová + krémová + zelená

### Květiny (hodně!):

**Hlavní hvězdy:**
- Růže všech druhů
- Pivoňky (pokud sezona)
- Hortenzie
- Dalie
- Lilie

**Zahradní feeling:**
- Anglické zahradní růže
- Ivy (břečťan)
- Jasmín
- Levandule

### Ceremoniální prostor:

**Altar:**
- Květinová brána
- Symetrické aranžmá
- Stoličky ozdobené květinami
- Květinové běhouny

### Recepční prostor:

**Overhead dekorace:**
- Visící květinové instalace
- Girlandy z listí
- Floral chandelier

**Stoly:**
- Bohaté květinové centerpieces
- Různé výšky
- Svíčky mezi květinami

## 5. Glamorous (Luxusní elegance)

### Charakteristika stylu:

Okázalost, lesk a luxus pro ty, kteří chtějí zazářit.

**Klíčové prvky:**
- ✨ Krystaly a třpyt
- ✨ Metalické akcenty
- ✨ Bohatá výzdoba
- ✨ Drama a elegance
- ✨ Luxusní materiály

### Barevné palety:

**Klasický glamour:**
- Zlatá + bílá + krémová
- Stříbrná + šedá + bílá
- Růžově zlatá (rose gold) + bílá

**Odvážný glamour:**
- Černá + zlatá
- Burgundy + zlatá
- Smaragdová + zlatá

### Textury a materiály:

- Samet
- Akryl a sklo
- Zrcadla
- Krystaly a diamanty
- Metalické povrchy

### Světlo a lesk:

**Osvětlení:**
- Křišťálové lustry
- Candelabras
- Votivní svíčky všude
- Pinspot lighting na centra stolů

**Třpyt:**
- Glitter běhouny
- Sequined table cloths
- Crystal strands
- Rhinestone akcenty

### Květiny:

**Luxusní volba:**
- Velké orchideje
- Importované růže
- Kaly
- Amaryllis

**Prezentace:**
- Vysoké centerpieces
- Krystaly na stoncích
- Zrcadlové podnosy
- Luxusní vázy

## 6. Beachové a Tropical Svatby

### Charakteristika:

Relaxovaná atmosféra u moře nebo tropická exotika.

**Beach wedding:**
- 🌊 Bílá + navy + zlatá
- 🌊 Světlé dřevo
- 🌊 Mořské motivy
- 🌊 Jednoduchost

**Tropical wedding:**
- 🌺 Živé barvy
- 🌺 Tropické listy
- 🌺 Exotické květiny
- 🌺 Barevná zábava

### Květiny:

**Beach:**
- Bílé růže
- Hortenzie
- Gypsophila
- Trochu zelené

**Tropical:**
- Ptačí květ (bird of paradise)
- Anthurium
- Hibiscus
- Tropická zeleň (monstera, palmy)

## Jak vybrat svůj styl?

### Položte si otázky:

1. **Jaká je vaše osobnost?**
   - Romantická = Garden nebo Rustic
   - Moderní = Minimalist nebo Glamorous
   - Dobrodružná = Boho nebo Tropical

2. **Místo konání?**
   - Stodola = Rustic
   - Zahrada = Garden Romance nebo Boho
   - Hotel = Glamorous nebo Minimalist
   - Pláž = Beach nebo Tropical

3. **Roční období?**
   - Jaro = Garden, pastelové
   - Léto = Tropical, živé barvy
   - Podzim = Rustic, teplé tóny
   - Zima = Glamorous, elegance

4. **Rozpočet?**
   - Vyšší = Glamorous, bohaté květiny
   - Střední = Garden, Boho
   - Skromnější = Rustic, Minimalist (méně je více)

## Mixing stylů

Nebojte se kombinovat!

**Oblíbené kombinace:**
- Rustic + Boho = Rustic Boho
- Modern + Garden = Contemporary Romance
- Boho + Tropical = Exotic Boho
- Rustic + Glamorous = Rustic Elegance

## Praktické tipy

### Začátek plánování:

1. **Vytvořte mood board**
   - Pinterest je váš přítel
   - Sbírejte inspirace
   - Najděte společné prvky

2. **Zvolte 2-3 hlavní barvy**
   - Nezvolte příliš mnoho
   - Konzistence je klíčová

3. **Najděte inspirační foto**
   - Ukažte floristovi
   - Ukažte dekoratérovi
   - Sdílejte vizi

### Rozpočet:

**Kde ušetřit:**
- DIY menší dekorace
- Sezonní květiny
- Pronájem místo koupě
- Méně květin, více zelené

**Kde investovat:**
- Květiny (viditelné na fotkách)
- Osvětlení (tvoří atmosféru)
- Hlavní focal points
- Profesionální dekoratér pro velké instalace

## Závěr

Váš svatební styl by měl odrážet vás jako pár. Nebojte se být kreativní a vytvořit něco unikátního!

**Potřebujete pomoc se svatební dekorací?** Kontaktujte nás pro osobní konzultaci a nabídku svatebních balíčků!
    `,
  },
  {
    id: '6',
    title: 'Candy Bar: Kompletní průvodce sladkým stolem',
    slug: 'candy-bar-pruvodce',
    excerpt: 'Naučte se vytvořit dokonalý candy bar, který bude ozdobou vaší oslavy. Od výběru sladkostí po stylovou prezentaci.',
    category: 'DIY',
    author: 'Klára Nová',
    date: '28. února 2026',
    readTime: '10 min',
    image: 'figma:asset/a3f1958933be02942746a356711c4a6b1358c97a.png',
    tags: ['candy bar', 'sladkosti', 'DIY', 'dekorace'],
    seoKeywords: ['candy bar', 'sladký stůl', 'jak udělat candy bar', 'dessert table'],
    content: `
# Candy Bar: Kompletní průvodce sladkým stolem

Candy bar je nejlepší způsob, jak potěšit hosty a vytvořit Instagram-worthy kout na vaší oslavě. Naučte se vytvořit dokonalý sladký stůl!

## Co je Candy Bar?

Candy bar (nebo také dessert table) je speciální stůl nebo kout na oslavě, kde jsou prezentovány různé sladkosti a dezerty. Hosté si mohou vybrat, ochutnat a často si odnést domů v pěkném sáčku.

## Plánování Candy Baru

### 1. Určete rozpočet

**Základní candy bar (30-50 hostů):**
- 3000-5000 Kč (DIY s jednoduchými sladkostmi)
- 5000-10000 Kč (s objednanými dezerty)
- 10000+ Kč (luxusní s custom dezerty)

### 2. Zvolte barevné schéma

**Sladění s tématem oslavy:**
- Narozeniny: barvy podle tématu
- Svatba: barvy svatby
- Baby shower: růžová/modrá nebo neutrální
- Vánoce: červená, zelená, zlatá

**Trendy kombinace 2026:**
- Pastelová duha
- Blush & gold
- Neutrální (béžová, krémová, bílá)
- Monochromatická (odstíny jedné barvy)

### 3. Vyberte hlavní dezert

**Možnosti:**
- **Dort** - klasická volba, středobod
- **Cupcake tower** - moderní alternativa
- **Donut wall** - trendy a zábavný
- **Macaron tower** - elegantní
- **Donut cake** - netradiční dort

## Co zahrnout do Candy Baru?

### Hlavní dezerty:

1. **Dort nebo cupcakes**
   - Hlavní hvězda
   - Odpovídá barvám
   - Pro krájení/servírování

2. **Cakepops**
   - Skvělé na fotky
   - Snadné na jedení
   - Různé dekorace

3. **Macarons**
   - Elegantní
   - Barevné
   - Luxusní dojem

4. **Cookies**
   - Decorated sugar cookies
   - Tematické tvary
   - Personalizované

5. **Brownies/Blondies**
   - Čokoládové
   - Různé příchutě
   - Snadné na porcování

### Bonbóny a sladkosti:

**V různých nádobách:**
- M&M's nebo Lentilky
- Gummy bears (želé medvídci)
- Bonbóny v barvách tématu
- Marshmallows
- Jelly beans
- Čokoládové pralinky
- Lízátka

**Tip:**
Vybírejte sladkosti v barvách vašeho tématu!

### Speciální položky:

- **Chocolate fountain** (čokoládová fontána)
- **Popcorn bar** (různé příchutě)
- **Ice cream sundae bar** (zmrzlinový bar)
- **S'mores station** (marshmallow, sušenky, čokoláda)

## Prezentace a styling

### Pozadí (Backdrop):

**Možnosti:**
- Balónková zeď
- Květinová zeď
- Drapérie a látky
- Sequin backdrop (třpytky)
- Personalizovaný banner s nápisem
- Papírové květiny

**DIY tipy:**
- Použijte látku nebo prostěradlo
- Přidejte světelný řetěz
- Vytvořte z balónků
- Tapeta nebo velký posterboard

### Stůl a vrstvení:

**Výška je klíčová!**
- Různé výšky vytvářejí vizuální zájem
- Použijte stojan na dorty různých velikostí
- Bedýnky, knihy, bloky pod ubrus

**Co potřebujete:**
- 3-5 různých výšek
- Větší položky vzadu, menší vpředu
- Symetrie nebo asymetrie (podle stylu)

**Běhoun na stůl:**
- Barevný ubrus nebo běhoun
- Sequined runner pro glamour
- Jutový běhoun pro rustic
- Prostý bílý ubrus jako základ

### Nádoby a displeje:

**Skleněné nádoby:**
- Apothecary jars (vysoké válcové)
- Bonbóny ve skleničkách
- Kelímky a poháry
- Bonboniéry

**Stojany na dezerty:**
- Cake stands (různé výšky)
- Cupcake towers
- Servírovací tácky
- Dřevěné bedýnky

**Materiály:**
- Sklo - elegantní
- Akryl - moderní
- Dřevo - rustic
- Kov - industrial nebo glamorous

### Cedule a popisky:

**Důležité prvky:**
- Hlavní nápis "Candy Bar", "Sweet Table", "Desserts"
- Popisky sladkostí (hlavně pro alergeny!)
- Nápis "Take a treat" nebo "Love is sweet"
- Dekorativní citáty

**Jak vytvořit:**
- Chalk board (křídová tabule)
- Akrylové štítky
- Dřevěné cedulky
- Printables (vytiskněte)
- Kaligrafie

## Praktické doplňky

### Pro hosty:

**Papírové sáčky nebo krabičky:**
- Pro odnos domů
- V barvách tématu
- S personalizovanými štítky
- Různé velikosti

**Lopatky a kleště:**
- U každé nádoby
- Různé velikosti
- Hygienické

**Ubrousky:**
- Tematické
- Dostatek (2-3 na hosta)
- U hlavních dezertů

**Talířky a vidličky:**
- Pro dezerty ke snídání
- Estetické
- V souladu s barvami

### Praktické tipy:

✅ **Lednice:**
- Plánujte, co potřebuje chlad
- Vystavte až těsně před akcí

✅ **Množství:**
- Počítejte 3-5 kusů sladkostí na hosta
- Hlavní dezert: 1 porce na hosta + 20%

✅ **Alergie:**
- Vyznačte alergeny
- Mějte bezlepkové/veganské varianty

✅ **Timing:**
- Stavte 1-2 hodiny před akcí
- Některé věci připravte den předem

## DIY Candy Bar krok za krokem

### Týden předem:

1. ✅ Objednejte nebo připravte dezerty
2. ✅ Nakupte bonbóny a sladkosti
3. ✅ Připravte dekorace
4. ✅ Vytiskněte štítky a cedule

### Den předem:

5. ✅ Připravte cookies, brownies
6. ✅ Naplňte skleničky bonbóny
7. ✅ Připravte všechny nádoby a stojany
8. ✅ Vytvořte backdrop

### V den akce:

9. ✅ Postavte stůl a backdrop
10. ✅ Arrange podle výšky
11. ✅ Přidejte dort a čerstvé dezerty
12. ✅ Finální styling (květiny, světýlka)
13. ✅ Udělejte fotku před příchodem hostů!

## Nápady podle typu oslavy

### Dětské narozeniny:

**Oblíbené položky:**
- Bonbóny ve tvaru postaviček
- Lentilky a M&M's
- Marshmallows
- Lízátka
- Gumídci
- Popcorn

**Prezentace:**
- Barevná a veselá
- Interaktivní (sami si nabírají)
- Bezpečné nádoby (ne sklo)

### Svatba:

**Elegantní výběr:**
- Macarons
- Čokoládové pralinky
- Elegantní cookies
- Mini dorty
- Fruit tartlets

**Styling:**
- Sofistikovaný
- Sladění s barvami svatby
- Kvalitní nádoby
- Květinové dekorace

### Baby Shower:

**Roztomilé dezerty:**
- Cupcakes s baby toppers
- Cookies ve tvaru miminek
- Pastelové bonbóny
- Marshmallow pops
- Mini cheesecakes

**Barvy:**
- Pastelové (růžová, modrá, žlutá)
- Neutrální (béžová, krémová)
- Gender reveal (překvapení)

### Graduation:

**Školní duch:**
- Cookies ve tvaru klobouků
- Bonbóny ve školních barvách
- Cupcakes s diplomem
- Čokoládové medaile

## Alternativy k Candy Baru

### 1. Donut Wall

**Co to je:**
- Dřevěná nebo akrylová zeď s kolíky
- Donuts na každém kolíku
- Skvělý vizuál

**Jak vytvořit:**
- DIY z dřevěné desky
- Kolíky na donuts
- Nebo pronájem/koupě

### 2. Ice Cream Bar

**Letní oblíbena:**
- Různé příchutě zmrzliny
- Toppingy (posypky, ovoce, sirupy)
- Kornouty a kelímky
- Retro zmrzlinový vozík

### 3. Fruit Bar

**Zdravější varianta:**
- Krásně aranžované ovoce
- Ovocné špízy
- Čokoládová fontána k namáčení
- Smoothie bar

### 4. S'mores Station

**Interaktivní zábava:**
- Marshmallows
- Graham crackers
- Čokoláda
- Ohniště nebo gril
- Hosté si sami připravují

## Tipy od profesionálů

### ✨ Vizuální tipy:

1. **Lichá čísla fungují lépe** - 3, 5, 7 položek na různých úrovních
2. **Opakování** - opakujte barvy a tvary
3. **Focal point** - jeden hlavní prvek (dort)
4. **Symetrie vs. Asymetrie** - vyberte styl a držte se ho

### 💰 Úsporné tipy:

1. **DIY dekorace** - vytiskněte štítky, vytvořte vlastní backdrop
2. **Sezonní ovoce** - levnější a čerstvější
3. **Bulk bonbóny** - kupte ve velkém
4. **Mix domácího a kup** - některé věci kupte, některé upečte

### ⏰ Časové úspory:

1. **Objednejte dezerty** - ušetříte čas na pečení
2. **Použijte hotové** - kupte cookies místo vlastních
3. **Jednoduchý styling** - méně je někdy více

## Závěr

Candy bar je skvělý způsob, jak dodat oslavě WOW faktor a potěšit všechny sladké jazýčky! S tímto průvodcem vytvoříte nezapomenutelný sladký stůl.

**Potřebujete dekorace pro váš Candy Bar?** Prozkoumejte náš sortiment dekoračních doplňků a balíčků!
    `,
  },
  {
    id: '7',
    title: 'Jak uspořádat nezapomenutelnou zahradní party',
    slug: 'zahradni-party-pruvodce',
    excerpt: 'Kompletní návod na uspořádání venkovní oslavy. Tipy na dekorace, program, občerstvení a co dělat při špatném počasí.',
    category: 'Tipy & Triky',
    author: 'Petra Nováková',
    date: '25. února 2026',
    readTime: '9 min',
    image: 'figma:asset/da9707b3db2b014631a086ce7d7837c610f794a0.png',
    tags: ['zahradní party', 'venkovní oslava', 'letní party', 'tipy'],
    seoKeywords: ['zahradní party', 'venkovní oslava', 'garden party', 'letní oslava'],
    content: `
Zahradní party je dokonalým způsobem, jak využít krásné počasí a užít si oslavu pod širým nebem. Zjistěte, jak na to!

## Kdy uspořádat zahradní party?

**Nejlepší období:**
- Květen až září (teplé měsíce)
- Odpoledne nebo večer (teplo, ale ne vedro)
- Zkontrolujte předpověď počasí týden předem

## Plánování prostoru

### Rozdělení zahrady na zóny:

**Jídelní zóna:**
- Stoly a židle
- Zastřešení nebo slunečníky
- Snadný přístup ke kuchyni

**Zábavní zóna:**
- Prostor pro hry
- Hudba/reproduktory
- Případně tančírna

**Lounge zóna:**
- Pohodlné sezení
- Polštáře a deky
- Relaxační koutek

## Dekorace a osvětlení

### Venkovní dekorace:

**Osvětlení:**
- Světelné řetězy mezi stromy
- Lampiony a lucerny
- Solar lights po cestičkách
- Svíčky v bezpečných držácích

**Květinová výzdoba:**
- Květináče a záhony
- Květinové kompozice na stolech
- Visící košíky

**Textilie:**
- Barevné ubrusy
- Polštáře na židle
- Deky pro večer

## Občerstvení a catering

### Grilování:

**Menu na grilu:**
- Kuřecí maso
- Klobásy a špekáčky
- Zelenina na grilu
- Kukuřice
- Halloumi sýr

**Salátový bar:**
- Různé druhy salátů
- Čerstvá zelenina
- Dressingy a omáčky

**Nápoje:**
- Limonády a džusy
- Ledový čaj
- Pivo a víno (pro dospělé)
- Voda s ovocem

## Program a zábava

### Pro děti:

- Nafukovací bazének
- Vodní hry
- Skákací hrad
- Malování na obličej
- Podni hry

### Pro dospělé:

- Míčové hry (pétanque, kuželky)
- Společenské hry venku
- Hudba a tanec
- Posezení u ohně

## Plán B pro špatné počasí

**Vždy mějte připraveno:**
- Stan nebo přístřešek
- Deštníky
- Alternativní místo uvnitř
- Změnu programu

## Praktické tipy

**Komfort hostů:**
- Repelent proti komárům
- Sunscreen
- Dostatek stínu
- Ventilátory při vedru

**Bezpečnost:**
- Označte všechny schody
- Osvětlení cest
- Hasicí přístroj u grilu
- Lékárnička

## Závěr

Se správným plánováním bude vaše zahradní party nezapomenutelná! Nezapomeňte si to užít a relaxovat společně s hosty.

**Potřebujete dekorace pro zahradní party?** Prohlédněte si naše venkovní dekorace a party balíčky!
    `,
  },
  {
    id: '8',
    title: 'Tematické party pro děti: Top 10 nápadů',
    slug: 'tematicke-party-pro-deti',
    excerpt: 'Nejlepší témata pro dětské oslavy s kompletními nápady na dekorace, hry, občerstvení a kostýmy pro každé téma.',
    category: 'Dětské party',
    author: 'Lucie Dvořáková',
    date: '20. února 2026',
    readTime: '11 min',
    image: 'figma:asset/12a6b0713f9ee84540bfa1a41c2e1dd154dc1b7c.png',
    tags: ['dětské party', 'témata', 'nápady', 'inspirace'],
    seoKeywords: ['tematické dětské party', 'témata pro narozeniny', 'dětská party nápady'],
    content: `
Objevte nejlepší témata pro dětské narozeniny a naučte se, jak je realizovat! Kompletní průvodce s nápady na dekorace, hry a zábavu.

## 1. Jednorožci a duha (Unicorn Party)

**Věk:** 3–8 let

**Barvy:** Pastelová duha, růžová, fialová, modrá

**Dekorace:**
- Balónková duha
- Jednorožcové postavy
- Třpytivá výzdoba
- Pastelové květiny

**Hry a aktivity:**
- Jízda na „jednorožci" (koně s rohem)
- Tvoření jednorožcových čelenek
- Hledání pokladu v duhových barvách

**Občerstvení:**
- Dort s jednorožcem
- Duhové cupcakes
- Barevný popcorn

## 2. Safari a zvířátka (Safari Adventure)

**Věk:** 2–7 let

**Barvy:** Zelená, hnědá, béžová, oranžová

**Dekorace:**
- Papírové palmy
- Zvířátka z džungle
- Liány a zelená výzdoba
- Safari balónky

**Hry:**
- Lov na zvířátka (scavenger hunt)
- Zvířecí maska
- Safari fotokoutek

**Občerstvení:**
- Dort se zvířátky
- Zvířecí cookies
- Ovocné špízy

## 3. Superhrdina (Superhero Party)

**Věk:** 4–10 let

**Barvy:** Červená, modrá, žlutá, černá

**Dekorace:**
- POW! BAM! nápisy
- Městská silueta
- Superhero bannery
- Komiks pozadí

**Hry:**
- Záchranná mise
- Tréninkový kurz superhrdinů
- Najdi padoucha

**Občerstvení:**
- Dort ve tvaru loga
- Super power nápoje
- Energy cookies

## 4. Princezny a rytíři (Royal Party)

**Věk:** 3–8 let

**Barvy:** Růžová, zlatá, fialová, modrá

**Dekorace:**
- Zlaté koruny
- Hrad z kartónu
- Elegantní výzdoba
- Květinové girlandy

**Hry:**
- Hledání prince/princezny
- Královská tančírna
- Výroba korunek

**Občerstvení:**
- Královský dort
- Korunka cookies
- Čajový dýchánek

## 5. Piráti a poklad (Pirate Adventure)

**Věk:** 4–9 let

**Barvy:** Černá, červená, bílá, zlatá

**Dekorace:**
- Pirátská vlajka
- Loď z kartónu
- Síť a lana
- Pokladové truhlice

**Hry:**
- Hledání pokladu
- Chůze po prkně
- Pirátský trénink

**Občerstvení:**
- Dort s lodí
- Zlaté mince (čokoládové)
- Pirátský punč

## 6. Vesmír a planety (Space Party)

**Věk:** 5–11 let

**Barvy:** Tmavě modrá, černá, stříbrná, holografická

**Dekorace:**
- Visící planety
- Hvězdy a měsíc
- Raketa
- Galaxie pozadí

**Hry:**
- Mise na Mars
- Stavba rakety
- Vesmírná výprava

**Občerstvení:**
- Planetární dort
- Hvězdné cookies
- Galaktické nápoje

## 7. Kouzelníci a magie (Magic Party)

**Věk:** 6–12 let

**Barvy:** Fialová, zlatá, černá, hvězdná

**Dekorace:**
- Kouzelnické hole
- Hvězdy a měsíce
- Tajemná výzdoba
- Knihy kouzel

**Hry:**
- Kouzelné show
- Naučte se trik
- Hledání magických předmětů

**Občerstvení:**
- Magický dort
- Kouzelný elixír
- Hvězdné sladkosti

## 8. Dinosauři (Dino Party)

**Věk:** 3–8 let

**Barvy:** Zelená, hnědá, oranžová

**Dekorace:**
- Dinosauří postavy
- Tropická džungle
- Vejce dinosaurů
- Sopka

**Hry:**
- Vykopávky dinosaurů
- Dinosauří hon
- Hatching eggs (vylíhnutí)

**Občerstvení:**
- Dort s dinosaurem
- Vejce cookies
- Dino juice

## 9. Mořská víla (Mermaid Party)

**Věk:** 4–9 let

**Barvy:** Tyrkysová, fialová, růžová, zlatá

**Dekorace:**
- Mořské lastur y
- Perleťová výzdoba
- Vlny a vodní efekty
- Mořské řasy

**Hry:**
- Hledání pokladů v oceánu
- Mořská přehlídka
- Výroba korun z lastur

**Občerstvení:**
- Dort s mořskou vílou
- Perleťové cukroví
- Modré nápoje

## 10. Gaming Party (Video Games)

**Věk:** 8–13 let

**Barvy:** Neonové barvy, pixelová grafika

**Dekorace:**
- Pixelové postavy
- Gaming nápisy
- Ovladače
- LED osvětlení

**Hry:**
- Turnaj ve hrách
- Výtvarné aktivity
- Escape room

**Občerstvení:**
- Pixelový dort
- Energy drinks
- Gamerské snacky

## Jak vybrat správné téma?

**Zeptejte se dítěte:**
- Co ho aktuálně baví?
- Jaké má oblíbené postavy?
- Jaké barvy má rád?

**Zvažte:**
- Věk dítěte
- Rozpočet
- Místo konání
- Počet hostů

## Závěr

Každé dítě je jedinečné a jeho oslava by to měla odrážet! Vyberte téma, které udělá radost vašemu malému oslavenci.

**Potřebujete tematické dekorace?** Prozkoumejte naše party balíčky pro každé téma!
    `,
  },
];

// Helper function to get post by slug
export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

// Helper function to get related posts
export function getRelatedPosts(currentPostId: string, limit: number = 3): BlogPost[] {
  return blogPosts
    .filter(post => post.id !== currentPostId)
    .slice(0, limit);
}

// Helper function to get posts by category
export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter(post => post.category === category);
}

// Helper function to get featured posts (for homepage)
export function getFeaturedPosts(limit: number = 3): BlogPost[] {
  return blogPosts.slice(0, limit);
}
