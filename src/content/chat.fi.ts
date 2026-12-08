// Chat-assistentti suomeksi: vastaukset, jatkokysymykset ja suomenkieliset avainsanat aiheittain.
// Aiheet ja säännöt ovat chat-knowledge.ts-tiedostossa. Älä lupaa täällä mitään, mitä ei lue sivustolla.
// Avainsanat ovat sanavartaloita, koska haku vertaa sanojen alkua («hinn» → hinnat, hinnasta).
// TODO: suomea äidinkielenään puhuva tarkistaa tekstit ennen julkaisua.

import type { LocalTopic, TopicId } from "./chat-knowledge";
import { demos } from "./demos";
import { fi } from "./fi";
import { draftDays, money, site } from "./shared";

const m = money("fi");
const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
const brandGen = `${site.name}in`;

export const chatFi: Record<TopicId, LocalTopic> = {
  fallback: {
    answer: "En ole varma, enkä halua arvata. Lähetä meille viesti, niin ihminen vastaa sinulle. Voit myös kysyä minulta hinnasta, verkkotunnuksesta, Googlesta, ulkoasusta tai siitä, miten työskentelemme.",
    followUps: ["Mitä kotisivut maksavat?", "Miten näyn Googlessa?", "Miten se käytännössä menee?"],
  },
  why: {
    strong: ["miksi kotisivut", "lisää asiakkaita", "uusia asiakkaita", "tarvitsenko kotisivut", "kannattaako"],
    weak: ["miksi", "tarpeen"],
    answer: "Ihmiset tarkistavat yritykset netistä ennen kuin ostavat. Jos et löydy sieltä, he valitsevat usein jonkun, joka löytyy. Kotisivujen avulla asiakkaat löytävät sinut ja voivat ottaa yhteyttä silloinkin, kun olet kiinni.",
  },
  social: {
    strong: ["sosiaalinen media", "somessa", "somen"],
    answer: fi.faqGeneral[0].a,
  },
  domain: {
    strong: ["verkkotunn", "domain", "domainin", "nettiosoite"],
    weak: ["ostaa", "osoite", "rekisteröi", "oma", "oman", "tarvitsen"],
    answer: "Verkkotunnus on kotisivujesi osoite, esimerkiksi yrityksesi.fi. Ostat ja maksat sen itse verkkotunnusten välittäjältä, yleensä pientä vuosimaksua vastaan. Silloin omistat verkkotunnuksen itse. Otamme sen käyttöön puolestasi maksutta, ja jos sinulla ei vielä ole sellaista, autamme sinua valitsemaan ja ostamaan sen.",
    followUps: ["Mitä on webhotelli?", "Saanko sähköpostin omaan verkkotunnukseen?"],
  },
  businessEmail: {
    strong: ["sähköposti", "sähköpostiosoite", "yrityksen sähköposti", "oma sähköposti"],
    answer: "Sähköpostiosoite omassa verkkotunnuksessa (kuten info@yrityksesi.fi) näyttää ammattimaisemmalta kuin Gmail-osoite. Se otetaan yleensä käyttöön verkkotunnuksen välittäjän tai sähköpostipalvelun kautta. Kysy meiltä, niin katsomme, mikä sopii sinulle.",
  },
  hosting: {
    strong: ["webhotell", "palvelin", "palvelime", "ylläpitopalvel", "alhaalla", "käyttökatko"],
    answer: `Webhotelli eli hosting on paikka, jossa kotisivut «asuvat» internetissä, jotta kaikki pääsevät niille. Meillä palvelin ja ylläpito sisältyvät hintaan ${m.perMonth}. Sinun ei tarvitse miettiä sitä. ${m.vat}`,
  },
  https: {
    strong: ["sertifikaat", "lukko", "lukon", "ei suojattu"],
    answer: "https (lukko osoiterivillä) tarkoittaa, että yhteys on salattu. Ilman sitä selain merkitsee sivun «ei suojatuksi», ja se karkottaa kävijöitä. Meillä se kuuluu palvelimeen ja ylläpitoon.",
  },
  seo: {
    strong: ["hakukone", "hakukoneoptim", "näkyvyy", "näkyä", "näyn", "hakutulo", "sijoitu"],
    weak: ["löydy", "löytä", "haku", "hakea"],
    answer: "Jotta sinut löydetään Googlesta, tarvitset nopeat kotisivut, joilla on oikea rakenne, hyvät otsikot ja tekstiä, jossa käytetään asiakkaidesi hakusanoja, esimerkiksi «kampaamo» ja kaupunkisi nimi. Hakukoneoptimoinnin perusteet sisältyvät palveluumme. Tee myös ilmainen Google-yritysprofiili ja pyydä tyytyväisiltä asiakkailta arvosteluja.",
    followUps: ["Mikä on Google-yritysprofiili?", "Kuinka nopeat kotisivujen pitäisi olla?"],
  },
  businessProfile: {
    strong: ["yritysprofiil", "google maps", "kartta", "kartalla", "arvostel", "arvio"],
    answer: "Google-yritysprofiili on ilmainen, ja sen avulla näyt Google Mapsissa ja paikallisissa hauissa osoitteen, aukioloaikojen ja arvostelujen kanssa. Linkitä profiilista kotisivuillesi. Silloin lähellä olevat ihmiset löytävät sinut helpommin.",
  },
  mobile: {
    strong: ["mobiili", "puhelim", "kännykkä", "tabletti", "responsiiv"],
    answer: "Useimmat käyttävät kotisivuja puhelimella, joten sivujen täytyy toimia siellä yhtä hyvin kuin tietokoneella. Kaikki tekemämme kotisivut toimivat puhelimella, tabletilla ja tietokoneella.",
  },
  speed: {
    strong: ["nopeus", "nopea", "nopeat", "hidas", "hitaat", "latautu", "latausaika"],
    answer: "Kotisivujen pitäisi latautua parissa sekunnissa, muuten moni lähtee pois, ja Google nostaa nopeat sivut korkeammalle. Pienet kuvat, kevyt koodi ja hyvä palvelin auttavat paljon. Nopea latautuminen on osa sitä, mitä toimitamme.",
  },
  security: {
    strong: ["tietoturva", "turvallis", "hakkeroi", "hakkeri", "varmuuskopi", "virus"],
    answer: "Kotisivut täytyy pitää ajan tasalla, jotta ne pysyvät turvallisina. Vanhentuneet järjestelmät ovat hyökkääjien yleisin reitti sisään. Tietoturvapäivitykset sisältyvät ylläpitoomme.",
  },
  accessibility: {
    strong: ["saavutettav", "ruudunluk", "näkövamma", "heikkonäkö"],
    answer: "Saavutettavuus tarkoittaa, että kaikki voivat käyttää kotisivuja, myös ruudunlukijan, näppäimistön tai heikon näön kanssa. Se on hyvää kontrastia, selkeää rakennetta ja kuvien tekstivastineita. Testaamme saavutettavuuden kaikesta, mitä teemme.",
  },
  content: {
    strong: ["tekstit", "tekstej", "kuvat", "kuvia", "kuvaaja", "valokuv"],
    weak: ["kirjoittaa", "kirjoitta"],
    answer: "Hyvät kuvat ja lyhyet, selkeät tekstit myyvät parhaiten. Kerro, mitä tarjoat, kenelle ja miten sinuun saa yhteyden. Jos sinulla on omat kuvat ja logo, käytämme niitä, muuten mietimme asian yhdessä ensimmäisessä keskustelussa.",
  },
  brand: {
    strong: ["logo", "logon", "brändi", "graafinen ilme", "värit", "värej", "fontti"],
    answer: "Kotisivut saavat ulkoasun sinun väreilläsi ja tyylilläsi. Jos sinulla on jo logo ja värit, rakennamme niiden pohjalta. Jos tarvitset jotain uutta, kuten logon, kysy meiltä, mikä on mahdollista.",
  },
  design: {
    strong: ["ulkoasu", "ulkonäkö", "sivupohja", "pohja", "tyyli"],
    weak: ["kaunis", "hieno", "moderni"],
    answer: "Teemme ulkoasun sinulle, sinun väreilläsi. Emme käytä valmiita sivupohjia. Kävijöiden pitää nähdä nopeasti, mitä tarjoat ja miten sinuun saa yhteyden.",
  },
  privacy: {
    strong: ["tietosuoja", "eväste", "henkilötied", "gdpr"],
    answer: "Kotisivuilla, jotka keräävät henkilötietoja esimerkiksi lomakkeella, pitää olla tietosuojaseloste. Jos käytät evästeitä seurantaan tai mainontaan, kävijöiltä tarvitaan suostumus. Kysy meiltä, jos et ole varma, mitä sinun sivuillasi koskee.",
  },
  analytics: {
    strong: ["tilasto", "kävijä", "kävijämäär", "liikenne", "analytiik"],
    answer: "Kävijätilastot näyttävät, kuinka moni käy kotisivuillasi ja mitä he katsovat. On olemassa tietosuojaystävällisiä työkaluja, jotka eivät tarvitse evästeitä. Kerro, jos haluat sellaisen sivuillesi.",
  },
  booking: {
    strong: ["ajanvaraus", "varaa aika", "pöytävaraus", "varaus", "yhteydenottolomake", "lomake"],
    answer: "Yhteydenottolomake sisältyy hintaan. Jos tarvitset ajanvarauksen tai pöytävarauksen, voimme usein liittää sivuille jo käyttämäsi järjestelmän. Kerro, mitä käytät, niin selvitämme asian.",
  },
  languages: {
    strong: ["kieli", "kielet", "kielellä", "englanti", "ruotsi", "monikielinen", "käännös", "kääntä"],
    answer: "Kotisivuilla voi hyvin olla useita kieliä. Tämä sivusto on suomeksi, ruotsiksi, norjaksi, tanskaksi ja englanniksi. Jos haluat sivuillesi useita kieliä, kerro meille, niin otamme sen mukaan ehdotukseen.",
  },
  diy: {
    strong: ["tehdä itse", "itse tehdyt", "toimisto", "mainostoimisto", "kotisivukone"],
    weak: ["ero", "eroa", "muut"],
    answer: `Voit tehdä kotisivut itse Wixillä tai WordPressillä, mutta se vie aikaa, ja sinun pitää itse pitää ne ajan tasalla ja näkyvillä. Toimistot laskuttavat usein tuhansia euroja ennen kuin olet nähnyt mitään. Meillä kotisivujen tekeminen maksaa ${m.zero}, julkaisu ${m.website} ja ylläpito ${m.perMonth}, ja me hoidamme ylläpidon. ${m.vat}`,
  },
  monthly: {
    strong: ["kuukau", "kk", "ylläpito", "ylläpid", "kuukausimaksu", "tilaus", String(m.hostingAmount)],
    answer: `Hintaan ${m.perMonth} sisältyvät palvelin, tietoturvapäivitykset ja pienet teksti- ja kuvamuutokset, enintään tunti kuukaudessa. Kerro meille, niin hoidamme asian. Suuremmat työt hinnoitellaan erikseen. Se on alle ${m.perDay} päivässä, eikä sitoutumisaikaa ole. ${m.vat}`,
    followUps: ["Voinko irtisanoa?", "Voinko muokata kotisivuja itse?", "Mitä hintaan sisältyy?"],
  },
  price: {
    strong: ["hinta", "hinnat", "hinnan", "hinnoit", "maksaa", "maksavat", "maksu", "kustann", "paljonko", "halpa", "kallis", String(m.websiteAmount)],
    weak: ["euro", "rahaa"],
    answer: `Kotisivujen tekeminen maksaa ${m.zero}, ja näet lopputuloksen ennen kuin maksat mitään. Jos olet tyytyväinen, maksat kerran ${m.website}, kun sivut julkaistaan, ja sen jälkeen ${m.perMonth} ylläpidosta. Ei sitoutumisaikaa. ${m.vat}`,
    followUps: ["Mitä hintaan sisältyy?", "Mitä kuukausimaksuun sisältyy?", "Voinko irtisanoa?"],
  },
  included: {
    strong: ["sisält", "mitä saan", "paketti", "paketin"],
    answer: `Pakettiin sisältyy:\n${list(fi.pricing.bundle.featureGroups.flatMap((g) => g.items))}`,
    followUps: ["Mitä se maksaa?", "Kauanko se kestää?"],
  },
  lockIn: {
    strong: ["sitoutu", "määräaikai", "irtisano", "sopimus", "sopimukse"],
    answer: "Sitoutumisaikaa ei ole. Voit irtisanoa kuukausimaksun milloin haluat, ja kotisivut ovat edelleen sinun.",
  },
  ownership: {
    strong: ["omistaa", "omistus", "omistaj", "vaihtaa toimittajaa", "siirtää sivut"],
    answer: "Omistat kotisivut, verkkotunnuksen ja sisällön. Me ylläpidämme sivuja puolestasi, mutta omistus pysyy aina sinulla. Jos irtisanot, saat mukaasi verkkotunnuksen, tekstit, kuvat ja kopion valmiista sivuista, joita voit käyttää edelleen. Luovutamme ne maksutta 14 päivän kuluessa.",
  },
  notHappy: {
    strong: ["tyytyväi", "tyytymätön", "katua", "en pidä", "takuu", "riski"],
    weak: ["pidä"],
    answer: "Jos et ole tyytyväinen, et maksa mitään. Et sitoudu mihinkään ennen kuin itse päätät julkaista kotisivut.",
  },
  shop: {
    strong: ["verkkokaup", "verkkokauppa", "nettikaup", "myydä netissä", "kassa"],
    weak: ["myydä", "myy", "kauppa", "maksutapa", "mobilepay"],
    answer: "Jos haluat jotain aivan uutta, kuten verkkokaupan, saat ensin erillisen kiinteähintaisen tarjouksen, ja päätät itse, haluatko sen. Lähetä meille viesti siitä, mitä tarvitset.",
  },
  time: {
    strong: ["kauanko", "kuinka kauan", "kuinka nopeasti", "toimitusaika", "valmis", "valmiit"],
    weak: ["aika", "päivä", "viikko"],
    answer: `Saat ensimmäisen luonnoksen yleensä ${draftDays} arkipäivän kuluessa, ilmaiseksi. Sitten muokkaamme sitä, kunnes olet tyytyväinen. Loppu riippuu siitä, kuinka nopeasti saamme sinulta tekstit ja kuvat.`,
  },
  process: {
    strong: ["prosessi", "vaihee", "vaiheet", "miten se toimii", "miten se menee", "käytännössä"],
    answer: `Näin se menee:\n${fi.process.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join("\n")}`,
    followUps: ["Mitä tarvitsette minulta?", "Mitä se maksaa?"],
  },
  needFromMe: {
    strong: ["tarvitsette", "minulta", "valmistel", "materiaal"],
    answer: fi.faqGeneral[2].a,
  },
  changes: {
    strong: ["muuttaa", "muutos", "muutokset", "päivittä", "päivitys", "muokata", "muokkaa", "opastus"],
    weak: ["itse", "tekninen"],
    answer: "Teemme pienet teksti- ja kuvamuutokset puolestasi, enintään tunnin kuukaudessa. Ne sisältyvät ylläpitoon, ja suuremmat työt hinnoitellaan erikseen. Saat myös opastuksen, jotta voit halutessasi päivittää sisältöä itse. Sinun ei tarvitse olla tekninen.",
  },
  start: {
    strong: ["alkuun", "aloittaa", "aloitetaan", "tilata", "ottaa yhteyttä", "yhteydenotto", "soittaa", "puhelin", "tarjous", "tapaaminen", "sähköpost"],
    answer: `Lähetä viesti yhteystietosivun kautta tai sähköpostilla osoitteeseen ${site.email}. Keskustelemme, ja saat ilmaisen luonnoksen yleensä ${draftDays} arkipäivän kuluessa.`,
  },
  demos: {
    strong: ["esimerk", "referenss", "aiemmat työt", "toimiala", "toimialat", ...demos.map((d) => d.label.fi)],
    answer: `Meillä on esimerkkisivuja ${demos.length} toimialalle, muun muassa kampaamoille, kahviloille, sähköasentajille, kirvesmiehille ja tilitoimistoille. Katso, miltä kotisivut sinun toimialallasi voisivat näyttää. Yritykset ovat keksittyjä. Mikään niistä ei ole asiakkaamme.`,
  },
  services: {
    strong: ["palvelut", "palvelu", "mitä teette", "mitä tarjoatte"],
    answer: `Hoidamme koko työn:\n${list(fi.services.items.map((s) => `${s.title}: ${s.text}`))}`,
  },
  about: {
    strong: ["keitä olette", "kuka olet", "teistä"],
    answer: fi.about.paragraphs.join(" "),
  },
  greeting: {
    strong: ["hei", "moi", "moikka", "terve", "huomenta", "päivää"],
    answer: "Hei! Mitä haluaisit tietää? Osaan vastata useimpiin kysymyksiin kotisivuista ja siitä, mitä tarjoamme.",
    followUps: ["Mitä kotisivut maksavat?", "Mitä hintaan sisältyy?", "Tarvitsenko oman verkkotunnuksen?"],
  },
  thanks: {
    strong: ["kiitos", "kiitti", "kiitoksia"],
    weak: ["hienoa", "loistavaa", "täydellinen"],
    answer: "Ole hyvä! Jos haluat tietää vielä jotain, kysy vain. Jos haluat päästä alkuun, yhteystietosivu on seuraava askel.",
  },
  human: {
    strong: ["ihminen", "ihmisen", "botti", "oikea henkilö", "puhua jonkun kanssa"],
    answer: `Olen automaattinen assistentti, jolla on valmiit vastaukset kotisivuista ja ${brandGen} palveluista, en ihminen. Jos haluat puhua oikean ihmisen kanssa, lähetä viesti yhteystietosivun kautta, niin vastaamme itse.`,
  },
};
