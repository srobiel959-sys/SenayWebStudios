// Chattassistenten på svenska: svar, följdfrågor och svenska nyckelord per ämne.
// Ämnena och reglerna står i chat-knowledge.ts. Lova aldrig något här som inte står på hemsidan.
// TODO: läses igenom av en person med svenska som modersmål före lansering.

import type { LocalTopic, TopicId } from "./chat-knowledge";
import { demos } from "./demos";
import { draftDays, money, site } from "./shared";
import { sv } from "./sv";

const m = money("sv");
const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

export const chatSv: Record<TopicId, LocalTopic> = {
  fallback: {
    answer: "Det är jag inte säker på, och jag vill inte gissa. Skicka ett meddelande till oss, så svarar en människa. Du kan också fråga mig om pris, domän, Google, design eller hur vi jobbar.",
    followUps: ["Vad kostar en hemsida?", "Hur syns jag på Google?", "Hur går det till?"],
  },
  why: {
    strong: ["varför hemsida", "fler kunder", "nya kunder", "behöver jag en hemsida", "värt det", "lönar"],
    weak: ["varför", "nödvändigt"],
    answer: "Folk kollar upp företag på nätet innan de handlar. Finns du inte där väljer de ofta någon som gör det. Med en hemsida hittar kunderna dig, och de kan höra av sig även när du har stängt.",
  },
  social: {
    strong: ["sociala medier"],
    answer: sv.faqGeneral[0].a,
  },
  domain: {
    strong: ["domän", "domänen", "domäner", "webbadress"],
    weak: ["köpa", "adress", "registrera", "kosta", "eget", "egen", "behöver"],
    answer: "Domänen är hemsidans adress, till exempel dittforetag.se. Du köper och betalar den själv hos en domänleverantör, oftast för en liten årsavgift. Då äger du domänen själv. Vi sätter upp den åt dig gratis, och har du ingen ännu hjälper vi dig att välja och köpa en.",
    followUps: ["Vad är hosting?", "Kan jag få e-post på domänen?"],
  },
  businessEmail: {
    strong: ["e-post på domänen", "mejl på domänen", "mejladress", "e-postadress", "företagsmejl", "jobbmejl"],
    answer: "En e-postadress på egen domän (som info@dittforetag.se) ser proffsigare ut än en Gmail-adress. Den sätts oftast upp hos domänleverantören eller en e-posttjänst. Fråga oss, så tittar vi på vad som passar dig.",
  },
  hosting: {
    strong: ["webbhotell", "servrar", "drifttid", "nere"],
    answer: `Hosting är där hemsidan «bor» på internet, så att alla kan nå den. Hos oss ingår hosting och drift i ${m.hosting} i månaden. Du behöver inte tänka på det. ${m.vat}`,
  },
  https: {
    strong: ["certifikat", "hänglås", "hänglåset", "inte säker"],
    answer: "https (hänglåset i adressfältet) betyder att anslutningen är krypterad. Utan det märker webbläsaren sidan som «inte säker», och det skrämmer bort besökare. Hos oss ingår det i hostingen och driften.",
  },
  seo: {
    strong: ["sökmotor", "sökmotoroptimering", "rankning", "ranka", "synas", "synlig", "synlighet", "sökresultat", "toppen på google"],
    weak: ["hitta", "hittas", "sök", "söka"],
    answer: "För att hittas på Google behöver du en snabb hemsida med rätt struktur, bra rubriker och text som använder orden dina kunder söker på, till exempel «frisör» och namnet på din stad. Grundläggande sökmotoroptimering ingår hos oss. Skapa också en gratis Google-företagsprofil, och be nöjda kunder om omdömen.",
    followUps: ["Vad är en Google-företagsprofil?", "Hur snabb bör hemsidan vara?"],
  },
  businessProfile: {
    strong: ["företagsprofil", "google företag", "karta", "kartan", "recensioner", "omdömen"],
    answer: "En Google-företagsprofil är gratis och gör att du syns i Google Maps och i lokala sökningar, med adress, öppettider och omdömen. Länka till din hemsida från profilen. Då hittar folk i närheten dig lättare.",
  },
  mobile: {
    strong: ["mobilen", "mobilanpassad", "surfplatta"],
    answer: "De flesta besöker hemsidor i mobilen, så sidan måste fungera lika bra där som på datorn. Alla hemsidor vi gör är anpassade för mobil, surfplatta och dator.",
  },
  speed: {
    strong: ["hastighet", "snabb", "långsam", "laddningstid", "laddar", "prestanda", "snabb hemsida"],
    answer: "En hemsida bör laddas på ett par sekunder, annars går många vidare, och Google rankar snabba sidor högre. Små bilder, enkel kod och bra hosting gör mycket. Snabb laddning är en del av det vi levererar.",
  },
  security: {
    strong: ["säkerhet", "säker", "hackad", "hackade", "tryggt", "trygg", "säkerhetskopia"],
    answer: "En hemsida måste hållas uppdaterad för att vara säker. Föråldrade system är den vanligaste vägen in för angripare. Säkerhetsuppdateringar ingår i driften hos oss.",
  },
  accessibility: {
    strong: ["tillgänglighet", "tillgänglig", "skärmläsare", "synskadad"],
    answer: "Tillgänglighet betyder att alla kan använda hemsidan, även med skärmläsare, tangentbord eller nedsatt syn. Det handlar om bra kontrast, tydlig struktur och text till bilder. Vi testar tillgängligheten på allt vi gör.",
  },
  content: {
    strong: ["texter", "bilder", "bilderna", "fotograf", "foto"],
    weak: ["skriva"],
    answer: "Bra bilder och korta, tydliga texter säljer bäst. Berätta vad du erbjuder, vem det är för och hur man kontaktar dig. Har du egna bilder och logotyp använder vi dem, annars löser vi det tillsammans i första samtalet.",
  },
  brand: {
    strong: ["logotyp", "logga", "loggan", "grafisk profil", "färger", "färgerna", "typsnitt"],
    answer: "Hemsidan får en design i dina färger och din stil. Har du logotyp och färger sedan tidigare bygger vi vidare på dem. Behöver du något nytt, som en logotyp, kan du fråga oss vad som är möjligt.",
  },
  design: {
    strong: ["designen", "utseende", "utseendet", "mall", "mallar"],
    weak: ["snygg", "modern"],
    answer: "Vi gör designen åt dig, i dina färger. Vi använder inga färdiga mallar. Besökarna ska snabbt se vad du erbjuder och hur de kontaktar dig.",
  },
  privacy: {
    strong: ["integritet", "kakor", "personuppgifter", "dataskydd"],
    answer: "Hemsidor som samlar in personuppgifter, till exempel via ett formulär, bör ha en integritetspolicy. Använder du kakor för spårning eller annonser måste besökarna samtycka. Fråga oss om du är osäker på vad som gäller för din sida.",
  },
  analytics: {
    strong: ["statistik", "besökare", "trafik", "besöksstatistik"],
    answer: "Besöksstatistik visar hur många som besöker hemsidan och vad de tittar på. Det finns integritetsvänliga verktyg som inte behöver kakor. Säg till om du vill ha det på din sida.",
  },
  booking: {
    strong: ["bokning", "tidsbokning", "boka tid", "bordsbokning", "kontaktformulär", "formulär"],
    answer: "Kontaktformulär ingår. Behöver du tidsbokning eller bordsbokning kan vi ofta koppla in den lösning du redan använder. Berätta vad du använder, så löser vi det.",
  },
  languages: {
    strong: ["språk", "engelska", "svenska", "flerspråkig", "översätta", "översättning"],
    answer: "En hemsida kan gärna ha flera språk. Den här finns på svenska, norska, danska, finska och engelska. Vill du ha flera språk på din sida, säg till, så tar vi med det i förslaget.",
  },
  diy: {
    strong: ["göra själv", "bygga själv", "byrå", "byråer", "webbyrå"],
    weak: ["skillnad", "skillnaden", "andra"],
    answer: `Du kan bygga en hemsida själv med Wix eller WordPress, men det tar tid, och du måste själv hålla den uppdaterad och synlig. Byråer tar ofta många tusen kronor innan du har sett något. Hos oss kostar det ${m.zero} att få den gjord, ${m.website} när den går live och ${m.hosting} i månaden, och vi sköter driften. ${m.vat}`,
  },
  monthly: {
    strong: ["månad", "månatlig", "mån", "underhåll", "abonnemang", String(m.hostingAmount)],
    answer: `För ${m.hosting} i månaden får du hosting, säkerhetsuppdateringar och små ändringar i text och bilder, upp till 1 timme i månaden. Säg till, så fixar vi det. Större jobb prissätts separat. Det är under ${m.perDay} om dagen, och ingen bindningstid. ${m.vat}`,
    followUps: ["Kan jag säga upp?", "Kan jag ändra hemsidan själv?", "Vad ingår?"],
  },
  price: {
    strong: ["kosta", "kostar", "kostnad", "kostnader", "betala", "billig", "billigt", "dyr", "dyrt", String(m.websiteAmount)],
    weak: ["kronor", "pengar"],
    answer: `Det kostar ${m.zero} att få hemsidan gjord, och du ser resultatet innan du betalar något. Är du nöjd betalar du ${m.website} en gång när den går live, och sedan ${m.hosting} i månaden för drift och underhåll. Ingen bindningstid. ${m.vat}`,
    followUps: ["Vad ingår?", `Vad får jag för ${m.hosting} i månaden?`, "Kan jag säga upp?"],
  },
  included: {
    strong: ["ingår", "inkluderat", "vad får jag", "paketet", "paket"],
    answer: `Det här ingår i paketet:\n${list(sv.pricing.bundle.featureGroups.flatMap((g) => g.items))}`,
    followUps: ["Vad kostar det?", "Hur lång tid tar det?"],
  },
  lockIn: {
    strong: ["bindningstid", "bunden", "uppsägning", "säga upp", "avtal"],
    answer: "Det finns ingen bindningstid. Du kan säga upp månadspriset när du vill, och hemsidan är fortfarande din.",
  },
  ownership: {
    strong: ["äger", "äga", "äganderätt", "byta leverantör", "flytta hemsidan"],
    answer: "Du äger hemsidan, domänen och innehållet. Vi sköter driften åt dig, men äganderätten stannar alltid hos dig. Säger du upp tar du med dig domänen, texterna, bilderna och en kopia av den färdiga sidan, som du kan fortsätta använda. Vi lämnar över den gratis inom 14 dagar.",
  },
  notHappy: {
    strong: ["nöjd", "missnöjd", "ångra", "inte gillar", "garanti"],
    weak: ["gillar"],
    answer: "Blir du inte nöjd betalar du ingenting. Du är inte bunden till något förrän du själv väljer att lägga ut hemsidan live.",
  },
  shop: {
    strong: ["webbshop", "webbutik", "e-handel", "näthandel", "sälja på nätet"],
    weak: ["sälja", "betalning"],
    answer: "Vill du ha något helt nytt, som en webbshop, får du först en egen offert med fast pris, och du bestämmer själv om du vill ha det. Skicka ett meddelande om vad du behöver.",
  },
  time: {
    strong: ["hur lång tid", "hur snabbt", "leveranstid", "leverans"],
    weak: ["tid", "dagar", "veckor"],
    answer: `Du får ett första utkast, oftast inom ${draftDays} arbetsdagar, gratis. Sedan justerar vi tills du är nöjd. Resten beror på hur snabbt vi får text och bilder från dig.`,
  },
  process: {
    strong: ["arbetsgång", "hur går det till", "hur fungerar det"],
    answer: `Så här går det till:\n${sv.process.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join("\n")}`,
    followUps: ["Vad behöver ni från mig?", "Vad kostar det?"],
  },
  needFromMe: {
    strong: ["behöver ni", "från mig", "förbereda", "material"],
    answer: sv.faqGeneral[2].a,
  },
  changes: {
    strong: ["ändra", "ändring", "ändringar", "uppdatera", "uppdatering", "redigera", "utbildning"],
    weak: ["själv", "teknisk"],
    answer: "Små ändringar i text och bilder gör vi åt dig, upp till 1 timme i månaden. Det ingår i driften, och större jobb prissätts separat. Du får också utbildning, så att du kan uppdatera innehållet själv om du vill. Du behöver inte vara teknisk.",
  },
  start: {
    strong: ["komma igång", "kom igång", "starta", "beställa", "kontakta", "ringa", "offert", "möte", "mejla", "mejl"],
    answer: `Skicka ett meddelande via kontaktsidan eller mejla ${site.email}. Vi tar ett samtal, och oftast inom ${draftDays} arbetsdagar får du ett gratis utkast.`,
  },
  demos: {
    strong: ["exempel", "referenser", "tidigare arbeten", "bransch", "branscher", ...demos.map((d) => d.label.sv)],
    answer: `Vi har exempelsidor för ${demos.length} branscher, bland annat frisör, kafé, elektriker, snickare och redovisning. Se hur en hemsida för din bransch kan se ut. Företagen är påhittade. Inget av dem är kunder.`,
  },
  services: {
    strong: ["tjänster", "tjänst", "vad gör ni", "vad erbjuder ni"],
    answer: `Vi gör hela jobbet:\n${list(sv.services.items.map((s) => `${s.title}: ${s.text}`))}`,
  },
  about: {
    strong: ["vilka är ni", "om er"],
    answer: sv.about.paragraphs.join(" "),
  },
  greeting: {
    strong: ["hej", "hejsan", "tjena", "god morgon", "god dag"],
    answer: "Hej! Vad undrar du? Jag kan svara på det mesta om hemsidor, och om vad vi erbjuder.",
    followUps: ["Vad kostar en hemsida?", "Vad ingår?", "Behöver jag en egen domän?"],
  },
  thanks: {
    strong: ["tack", "tack så mycket", "tackar"],
    weak: ["toppen", "perfekt"],
    answer: "Varsågod! Undrar du något mer är det bara att fråga. Vill du komma igång är kontaktsidan nästa steg.",
  },
  human: {
    strong: ["människa", "riktig person", "prata med någon"],
    answer: `Jag är en automatisk assistent med färdiga svar om hemsidor och om ${site.name}, inte en människa. Vill du prata med en riktig person, skicka ett meddelande via kontaktsidan, så svarar vi själva.`,
  },
};
