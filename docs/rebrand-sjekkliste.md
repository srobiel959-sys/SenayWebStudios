# Rebrand til Frontdor – det du gjør utenfor koden

Koden er klar på grenene `feat/frontdor-norden` (navnet uten ø) og `feat/lokal-lansering` (hele Norge, norsk og engelsk). Dette kan bare du gjøre. Ingenting her er gjort ennå.

## Før pull requesten merges
- [ ] **Kjøp domenet** `frontdor.no` (for eksempel hos Domeneshop). Vurder også `frontdor.se`, `.dk` og `.fi`, som kan videresende til `frontdor.no/sv`, `/da` og `/fi`.
- [ ] **Koble `frontdor.no` til Vercel-prosjektet:** Settings → Domains. Følg DNS-oppskriften Vercel viser.
- [ ] **Valgfritt: e-post på domenet.** Siden bruker `post.frontdor@gmail.com` nå. Vil du ha `post@frontdor.no`, sett opp videresending hos Domeneshop til Gmail-adressen, og be Claude bytte `email` i `src/content/brand.ts`.
- [ ] **Sjekk** at https://frontdor.no viser forhåndsvisningen eller produksjonen. Nettsiden peker allerede
  dit (kanonisk adresse, sidekart, delingsbilder), så merge først når domenet virker.

## Firma
- [ ] Registrer ENK «Frontdor Robiel» i Brønnøysundregistrene. Bekreft navnet.
- [ ] Legg inn juridisk navn og organisasjonsnummer i `src/content/brand.ts` (`legalName`, `orgNr`),
  eller send dem til Claude.

## Tjenester og kontoer
- [ ] **Formspree:** nytt navn på skjemaet, og la det sende til `post.frontdor@gmail.com`. Skjema-ID-en kan stå.
- [ ] **Stripe:** bedriftsnavn, navnet som vises på kortutskriften, og e-post.
- [ ] **Instagram, Facebook og LinkedIn:** navn, brukernavn, profilbilde og forsidebilde
  (ligger klare i `brand-kit/social/`).
- [ ] **Google Bedriftsprofil:** navn, nettside, logo og område (Norge, Sverige, Danmark og Finland).
- [ ] **GitHub:** repoet heter fortsatt `SenayWebStudios`. Bytt navn under Settings → Repository name,
  for eksempel til `frontdor`. GitHub videresender de gamle adressene.
- [ ] **Vercel:** prosjektet heter fortsatt `senaywebstudios`. Bytt under Settings → General → Project Name.
  Den gamle adressen senaywebstudios.vercel.app kan forsvinne. Sjekk Domains etterpå.

## Når domenet virker
- [ ] Bekreft domenet i Google Search Console og send inn sidekartet (`https://frontdor.no/sitemap.xml`).
- [ ] Del en lenke i WhatsApp eller Messenger og se at delingsbildet med Frontdor-logoen kommer opp.

## Fem språk
- [ ] **Priser i lokal valuta:** bestem beløpene i svenske kroner, danske kroner og euro, og gi dem til Claude
  (eller skriv dem i `priceTable` i `src/content/shared.ts`). Til da vises den norske prisen, merket «NOK».
- [ ] **Slagord på de andre språkene:** godkjenn eller endre forslagene i `src/content/brand.ts`.
- [ ] **Morsmålsleser:** få en svensk, en dansk og en finsk leser til å gå gjennom sidene før lansering.
- [ ] **Samisk:** finn en oversetter når du vil ha nordsamisk med.
