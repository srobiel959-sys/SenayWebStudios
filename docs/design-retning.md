# Designretning for eksempelsidene (desember 2026)

Inspirasjonen er hentet fra populære landingssider på Dribbble (søkene «restaurant landing page», «salon website», «barber website», «construction website», «bakery website», «dental clinic website», «plumber website» og «yoga studio website», 05.12.2026). **Ingenting er kopiert.** Vi tar med oss mønstre (oppsett, rytme, typografi), ikke tekst, bilder, logoer eller fargekombinasjoner fra et bestemt skudd.

## Det de beste har felles
1. **Én stor idé øverst.** Overskriften er stor (6–9 vw på PC) og har en tydelig stemme. Brødteksten er liten og rolig ved siden av.
2. **To skrifter med kontrast.** En karakterfull visningsskrift (smal grotesk, kontrastrik serif eller kursiv serif) mot en nøytral brødskrift. Ofte et kursivt ord i overskriften som aksent («The art of the *perfect* cut»).
3. **Små merkelapper over overskriftene** (kicker): «BARBER LOUNGE · BY APPOINTMENT», «Assorted Menu», «01 / Tjenester». Sperret skrift eller en liten pille.
4. **Bildet gjør jobben.** Enten fra kant til kant med teksten oppå, eller i en tydelig form: avrundet, bue, sirkel eller høyt utsnitt.
5. **Fargeblokker.** Hele seksjoner i primærfargen (oransje, flaskegrønn, svart) som bryter opp hvit eller kremfarget bunn.
6. **Rutenett som synes.** Tynne linjer som deler siden i kolonner (luksussalongen), eller nummererte kort 01–04 med hårfine skiller.
7. **Menyer som trykksaker.** Rett navn, en kort beskrivelse under og prisen til høyre, skilt med hårfine linjer eller prikker.
8. **Runde merker.** En sirkel med pil og tekst («Get in touch ↗»), eller et stempel («Est. 1985»). Gir sidene et håndverkspreg.
9. **Prosess i fire steg** for håndverk og tjenester (konsultasjon → plan → utførelse → levering), med ikon og nummer.
10. **Bestillingsskjema i heroen** for salonger og barberer: tjeneste, navn og tidspunkt rett på toppen.
11. **Mørke, varme sider** for barber og restaurant: svart eller dyp brun bunn, gull- eller kremtekst, mye luft.
12. **Ramme rundt alt.** Hele siden ligger som et kort med avrundede hjørner på en farget bunn, eller headeren er en avrundet pille.

## Det vi ikke tar med
- **Oppdiktede tall og anmeldelser** («450+ prosjekter», «4,9 ★», sitater fra kunder, «10K+ happy clients»). Dribbble er full av dem, men eksemplene våre er oppdiktet, og CLAUDE.md forbyr oppdiktede anmeldelser og tall. Vi viser bare det eksempelet faktisk har: tjenester, priser, åpningstider og en tekst om bedriften.
- **Kundelogoer** («Daikin, Honeywell …»).
- **Funksjoner Frontdor ikke selger:** nettbutikk med handlekurv, ekte timebestilling med kalender, innlogging. Skjemaene i eksemplene er bare til visning og merket «Eksempel».
- **Telefonnumre og adresser.** «Ring oss» går til kontaktseksjonen.
- **Sprett, karuseller som går av seg selv og evige animasjoner** (se bevegelsesreglene i CLAUDE.md).

## Fem maler
Hver mal er en egen toppseksjon og et eget uttrykk for resten av siden. Fargene kommer fra hvert eksempels `theme`, så samme mal ser forskjellig ut fra bransje til bransje.

| Mal | Mønstre (nummer over) | Passer for |
|---|---|---|
| **editorial** | 1, 3, 4 (høyt utsnitt), 6, 7 | rolige fagfolk: frisør, hudpleie, advokat, fysioterapeut, bakeri, tømrer |
| **cinematic** | 1, 2, 4 (kant til kant), 11, frostet brikke med åpningstid | stemning: barber, restaurant, fotograf, taktekker, anleggsgartner, klesbutikk |
| **poster** | 1 (navnet fyller bredden), 5, 8 (rundt CTA-merke), smal grotesk | energi: treningssenter, pizzeria, maler, trafikkskole, elektriker, bilverksted |
| **bento** | 6, 12, ruter med tittel, bilde, åpent nå, pris og CTA | oversikt: tannlege, renhold, regnskap, rørlegger, murer, catering, veterinær |
| **magazine** | 2 (kursiv aksent), 3, 4 (bue), sentrert masthead | følelse: neglsalong, yoga, kafé, blomsterbutikk, massasje |

## Bransjeseksjoner
- **Skjønnhet og helse:** «Bestill time» som forespørsel (mønster 10): velg tjeneste, «Når passer det?» (formiddag, ettermiddag, kveld), navn. Ingen datoer, ingen kalender.
- **Mat:** trykt meny (mønster 7) med kicker per gruppe.
- **Håndverk:** fire steg på et blueprint-rutenett (mønster 9): befaring → fast pris → jobben → ryddet, og «Gratis befaring».
- **Tjenester:** prosess og skjema.
- **Butikk:** katalogkort med «Spør om varen» i stedet for handlekurv.

## Skrifter
Brødteksten er alltid Inter. Visningsskriften velges per eksempel:

| Skrift | Uttrykk | Brukes av |
|---|---|---|
| Instrument Serif | tynn, elegant serif med fin kursiv | magazine, luksus |
| Fraunces | varm, myk serif | bakeri, kafé, restaurant |
| Space Grotesk | teknisk grotesk | regnskap, elektriker, tannlege |
| Bricolage Grotesque | tett, kraftig grotesk med karakter | poster, håndverk |
| Bodoni Moda | klassisk kontrast | frisør, barber, advokat |
| Manrope / Inter | nøytral | resten |

Alle lastes med `next/font`, `preload: false` og bare latin, så de ikke koster noe på Frontdor-sidene.

## Frontdor-siden
Frontdor holder seg til merkevaren (navy, hvit og sølv; Manrope og Inter; logoen urørt). Mønstrene vi låner:
- **Fargeblokker (5):** eksempler og pris i navy, med hvit mellom.
- **Kicker med linje (3)** over overskriftene på undersidene.
- **Ekte skjermbilder av eksemplene** i nettleser- og telefonrammer, alltid merket «Eksempel».
- **Større overskrifter** og mer luft.
