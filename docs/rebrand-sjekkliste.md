# Rebrand til Frontdør – det du gjør utenfor koden

Koden er klar på grenen `rebrand/frontdor`. Dette kan bare du gjøre. Ingenting her er gjort ennå.

## Før pull requesten merges
- [ ] **Kjøp domenene** `frontdor.no` og `frontdør.no` (for eksempel hos Domeneshop).
- [ ] **Koble `frontdor.no` til Vercel-prosjektet:** Settings → Domains. Følg DNS-oppskriften Vercel viser.
  `frontdør.no` kan videresende til `frontdor.no`.
- [ ] **Sett opp e-postvideresending** for `post@frontdor.no` hos Domeneshop, til e-posten du leser.
- [ ] **Sjekk** at https://frontdor.no viser forhåndsvisningen eller produksjonen. Nettsiden peker allerede
  dit (kanonisk adresse, sidekart, delingsbilder), så merge først når domenet virker.

## Firma
- [ ] Registrer ENK «Frontdør Robiel» i Brønnøysundregistrene. Bekreft etternavnet.
- [ ] Legg inn juridisk navn og organisasjonsnummer i `src/content/brand.ts` (`legalName`, `orgNr`),
  eller send dem til Claude.

## Tjenester og kontoer
- [ ] **Formspree:** nytt navn på skjemaet, og ny e-postadresse det sender til. Skjema-ID-en kan stå.
- [ ] **Stripe:** bedriftsnavn, navnet som vises på kortutskriften, og e-post.
- [ ] **Instagram, Facebook og LinkedIn:** navn, brukernavn, profilbilde og forsidebilde
  (ligger klare i `brand-kit/social/`).
- [ ] **Google Bedriftsprofil:** navn, nettside, logo og område (Askøy / Bergen).
- [ ] **GitHub:** repoet heter fortsatt `SenayWebStudios`. Bytt navn under Settings → Repository name,
  for eksempel til `frontdor`. GitHub videresender de gamle adressene.
- [ ] **Vercel:** prosjektet heter fortsatt `senaywebstudios`. Bytt under Settings → General → Project Name.
  Den gamle adressen senaywebstudios.vercel.app kan forsvinne. Sjekk Domains etterpå.

## Når domenet virker
- [ ] Bekreft domenet i Google Search Console og send inn sidekartet (`https://frontdor.no/sitemap.xml`).
- [ ] Del en lenke i WhatsApp eller Messenger og se at delingsbildet med Frontdør-logoen kommer opp.
