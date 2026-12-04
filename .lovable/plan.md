# Praktijk Sanitas — definitief voorstel contactformulier met Resend

## Status en grenzen

Dit is uitsluitend een plan ter beoordeling. De broncode, hosting, mailbox en DNS zijn niet gewijzigd; er is niets gepubliceerd. Alleen dit plandocument is opgesteld.

De gewenste productiearchitectuur blijft: Hostinger Business Webhosting met Node.js 22, TanStack Start, GitHub-synchronisatie en de bestaande Hostinger-mailbox `dokterkaat@praktijksanitas.be`. Resend verzorgt alleen uitgaande transactionele e-mails via HTTPS. Geen Nodemailer, SMTP, gegevensopslag of medische intake in deze wijziging.

**Belangrijk onderscheid:** deze architectuur kan technisch zonder Lovable Cloud op Hostinger draaien. De instructies van deze Lovable-werkruimte vereisen echter Cloud vóór het implementeren van nieuwe backendfunctionaliteit. Dat is geen beperking van TanStack Start of Resend. Goedkeuring van dit plan heft die werkruimtebeperking niet op en geeft geen toestemming om Cloud te activeren. Zolang die beperking geldt, kan ik hier de beschreven servercode niet uitvoeren als implementatietaak zonder jouw architectuurkeuze te schenden. De code zou dan buiten deze werkruimte moeten worden geïmplementeerd. Mijn eerdere onvoorwaardelijke aanbod om dit hier zonder Cloud in te bouwen was daarom niet correct.

## 1. Gecontroleerde huidige configuratie

Gecontroleerd in de projectbestanden én geïnstalleerde pakketten:

| Onderdeel | Huidige versie/configuratie |
| --- | --- |
| TanStack Start | `1.168.61` |
| TanStack Router | `1.170.42` |
| Vite | `8.1.7` |
| Nitro | `3.0.260603-beta` |
| Lovable Vite-configuratie | `2.28.0` |
| Server-ingang | `src/server.ts`, ingesteld via `vite.config.ts` |
| Cross-site-beveiliging | Bestaande `createCsrfMiddleware` voor serverfuncties in `src/start.ts` |

De configuratie ondersteunt buiten de Lovable-omgeving een Node-uitvoer via `NITRO_PRESET=node-server`. De daadwerkelijke Hostinger-startopdracht en omgevingsvariabelen zijn hier niet ingezien; die blijven een productiecontrole, geen reeds bewezen deployment.

Het huidige formulier valideert uitsluitend in de browser, vraagt een toelichting en toont daarna een voorbeeldbevestiging zonder te verzenden. Die voorbeeldbevestiging moet bij implementatie verdwijnen.

## 2. Definitieve privacyvariant

- Verwijder het veld **Korte toelichting** volledig: uit de pagina, formulierstatus, validatie en verzendgegevens.
- Verzamel uitsluitend naam, e-mailadres, optioneel telefoonnummer en één onderwerp uit een vaste lijst. Geen bijlagen, diagnoses, klachten, gezondheidsvragen of intakegegevens.
- Accepteer op de server geen extra velden zoals `message`, ook niet bij een zelfgemaakte aanvraag buiten het formulier om.
- Gebruik neutrale onderwerpen: `Kennismakingsgesprek`, `Afspraak aanvragen`, `Contactverzoek`. Geen aanduiding van leefstijlproblemen of medische behandeling in de e-mails.
- Waarschuw bij het formulier dat medische informatie niet via dit formulier of per e-mail moet worden gedeeld.
- Geen aanvraaginhoud in browseropslag, analytics of applicatielogs. Geen aanvraagdatabase in deze fase.

**Wat Resend ontvangt:**

| Bericht | Persoonsgegevens en overige gegevens |
| --- | --- |
| Melding aan de praktijk | Naam, e-mailadres, optioneel telefoonnummer en neutraal onderwerp van de aanvrager; praktijkadres als ontvanger; vaste afzender en antwoordadres |
| Ontvangstbevestiging | Alleen het e-mailadres van de aanvrager als ontvanger; generieke tekst zonder naam, telefoon, onderwerp of andere aanvraaginhoud; vaste afzender en antwoordadres |
| Technische verwerking | Berichtinhoud zoals hierboven, verzendtijd, bericht-ID, aflever-/bouncegegevens, willekeurige idempotentiesleutels en verbinding vanaf de Hostinger-server. Het IP-adres van de bezoeker wordt niet in de Resend-aanvraag meegestuurd |

Open- en kliktracking blijven uitgeschakeld. Resend kan berichtinhoud en technische gegevens verwerken volgens zijn bewaarbeleid; vóór ingebruikname moeten de actuele bewaartermijnen, DPA en doorgiftewaarborgen worden beoordeeld en beschreven in de privacy-informatie van de praktijk.

**GDPR-nuance:** we ontwerpen geen doorgifte van klachten, diagnoses of andere expliciete gezondheidsgegevens. Een absolute garantie dat dit juridisch nooit gezondheidsgegevens betreft is niet verantwoord: contact met een medische praktijk kan op zichzelf gevoelige context geven en iemand kan onbedoeld gevoelige informatie in een naamveld invoeren. Dat resterende risico en de doorgifte naar de VS moeten worden beoordeeld vóór ingebruikname. Deze minimale variant is geen automatische GDPR-certificering.

De regio Ireland bepaalt waar de e-mails worden verstuurd, niet waar alle gegevens worden opgeslagen. Resend bevestigt dat accountgegevens, e-mailmetadata, logs en API-records in de VS worden opgeslagen: [Resend — regio en gegevensopslag](https://resend.com/docs/dashboard/domains/regions).

## 3. Afzender en antwoordadres

Voor beide berichten:

- **From:** `Praktijk Sanitas <noreply@praktijksanitas.be>`.
- **Reply-To:** `dokterkaat@praktijksanitas.be`.
- Praktijkmelding: **To** `dokterkaat@praktijksanitas.be`; generiek e-mailonderwerp `Nieuw contactverzoek` en uitsluitend de vier toegestane gegevens in de inhoud.
- Ontvangstbevestiging: **To** het gevalideerde adres van de aanvrager; generiek e-mailonderwerp `Bevestiging contactverzoek`; geen inhoud van de aanvraag. Geen bevestiging van een geboekte afspraak of gegarandeerde levering.

Het bezoekersadres wordt niet als afzender gebruikt. Anders dan in het eerdere voorstel krijgt ook de praktijkmelding het vaste praktijkadres als Reply-To, conform jouw gewenste antwoordadres. De praktijk kan de bezoeker beantwoorden via het adres in de melding.

## 4. Serverwerking en bescherming

### Validatie

- `createServerFn({ method: 'POST' })` vanuit `@tanstack/react-start`, met `.inputValidator(...)` en serverhandler; aanroepen via `useServerFn`.
- Strikt schema met bestaande Zod: naam 2–100 tekens, geldig e-mailadres maximaal 254 tekens, telefoon optioneel en maximaal 20 tekens, onderwerp uitsluitend uit de drie vaste waarden.
- Spaties normaliseren; regeleinden/controltekens in naam, e-mail en telefoon afwijzen; veilige escaping voor HTML en een platte-tekstversie.
- Resend-aanvraag uitsluitend via `fetch('https://api.resend.com/emails', ...)` vanuit de server; geen sleutel, providerantwoord of serverhelper in de browserbundel.
- Alle verwachte fouten als gestructureerd, gesaneerd resultaat teruggeven, zodat bestaande algemene foutloggers geen aanvraag of Resend-antwoord loggen.

### Spam en dubbele verzending

- Bestaande CSRF-beveiliging behouden. Verborgen honeypot en serverondertekend kortlevend formuliertoken toevoegen; de invultijd is alleen een aanvullend signaal, geen volwaardige botbeveiliging.
- Voorgestelde basislimiet: maximaal 5 nieuwe verzendpogingen per 15 minuten per betrouwbaar vastgesteld client-IP. Vertrouwde proxyheaders eerst op Hostinger vaststellen; geen willekeurig door de bezoeker opgegeven IP vertrouwen.
- Tijdelijke begrensde servercache met verlopen items verwijderen; IP alleen als tijdelijk gehashte limiteridentificatie, niet naar Resend of logs. Geen aanvraaginhoud langdurig opslaan.
- Deze limiet geldt per Node-proces en vervalt bij herstart. Zonder gedeelde opslag is dit geen wereldwijd sluitende limiet bij meerdere processen; die beperking wordt expliciet gedocumenteerd.
- Willekeurige inzendings-ID via het formuliertoken; per bericht aparte `Idempotency-Key`, bijvoorbeeld `contact/<id>/practice` en `contact/<id>/receipt`. Dezelfde ID en dezelfde inhoud blijven bij herpogingen behouden; tijdens verzending worden velden en verzendknop vergrendeld.
- Resend bewaart idempotentiesleutels 24 uur. Buiten die termijn niet automatisch opnieuw verzenden met dezelfde aanvraag. Geen claim van onbeperkte of permanente deduplicatie: [Resend — idempotentiesleutels](https://resend.com/docs/dashboard/emails/idempotency-keys).

### Resultaat en fouten

1. Verzend eerst de praktijkmelding. Bij een fout of onzekere time-out: geen ontvangstbevestiging en geen succesmelding; behoud het formulier voor een veilige herpoging.
2. Verzend vervolgens de ontvangstbevestiging. Faalt die, dan is het resultaat **gedeeltelijk**: vermeld dat de praktijkmelding door de maildienst is geaccepteerd, maar de bevestiging niet kon worden verzonden. Toon niet de normale succespagina en stuur de praktijkmelding niet opnieuw bij herpoging.
3. Alleen als beide berichten door Resend zijn geaccepteerd, verschijnt de normale bevestiging. Dat betekent verzending geaccepteerd, niet gegarandeerd aangekomen in de inbox; latere bounces blijven mogelijk.
4. Ontbrekende configuratie in de Lovable-preview geeft een duidelijke fout, nooit gesimuleerd succes.
5. Logs bevatten hoogstens HTTP-status, gesaneerde foutcode, berichtfase en willekeurige correlatie-ID. Geen naam, adres, telefoon, onderwerp, requestbody, ruwe providerfout of sleutel. Ruwe providerfouten kunnen persoonsgegevens bevatten en worden daarom niet gelogd.

## 5. Hostinger-variabelen

Uitsluitend server-side in Hostinger, zonder `VITE_`-prefix, zonder waarden in Git:

| Variabele | Doel |
| --- | --- |
| `RESEND_API_KEY` | Eigen directe Resend-sleutel met alleen Sending access voor `praktijksanitas.be` |
| `CONTACT_FROM_EMAIL` | `Praktijk Sanitas <noreply@praktijksanitas.be>` |
| `CONTACT_RECIPIENT_EMAIL` | `dokterkaat@praktijksanitas.be` |
| `CONTACT_REPLY_TO_EMAIL` | `dokterkaat@praktijksanitas.be` |
| `CONTACT_FORM_SECRET` | Ondertekening van tijdelijke formuliertokens en limiteridentificatie |

Geen Resend-connector koppelen, geen sleutels in Lovable invoeren en geen externe gateway in deze gewenste productiearchitectuur. De configuratie wordt pas na afzonderlijk akkoord in Hostinger ingesteld.

## 6. Exacte DNS-records: nog te ontvangen

Er is hier geen toegankelijke Resend-verbinding en geen inzage in het Resend-tabblad **Records** voor jouw domein. Daarom kan ik de exacte gegenereerde DKIM-sleutel en doelen niet betrouwbaar geven. Voorbeeldwaarden worden niet als echte records gepresenteerd.

Benodigd: een schermafbeelding of export van **Domains → praktijksanitas.be → Records**, zonder API-sleutel. Als het domein daar nog niet is toegevoegd, vereist dat eerst jouw afzonderlijke toestemming; ik voeg het nu niet toe.

Na ontvangst volgt een exacte tabel met type, naam, waarde, prioriteit en TTL en een controle op conflicten. Resend kan naast DKIM tegenwoordig twee CNAME-records voor de Return-Path genereren, of een MX/TXT-paar op een verzendsubdomein. Alleen de werkelijk gegenereerde variant wordt overgenomen: [Resend — DNS-conflicten voorkomen](https://resend.com/docs/knowledge-base/how-do-i-avoid-conflicting-with-my-mx-records).

**Ongewijzigd laten:** alle bestaande Hostinger MX-, SPF-, DMARC-, website- en overige records en nameservers. Receiving in Resend blijft uit. Bij conflict op een verzendsubdomein wordt niets verwijderd of overschreven; eerst een vrij alternatief bespreken. Een nieuwe MX op een vrij verzendsubdomein is iets anders dan het wijzigen van de bestaande Hostinger MX-records.

## 7. Definitief overzicht van beoogde bestanden

| Bestand | Exact beoogde wijziging |
| --- | --- |
| `src/data/lifestyle-content.ts` | Centrale `CONTACT_TOPICS` met de drie neutrale waarden; bestaande praktijkgegevens en overige inhoud behouden |
| `src/lib/contact-validation.ts` — nieuw | Browserveilige types en strikt Zod-schema voor vier velden plus uitsluitend technische token/honeypotgegevens; geen `message`; veldfouten herbruikbaar maken |
| `src/lib/contact-security.server.ts` — nieuw | Formuliertokens, tijdelijke begrensde limiter, betrouwbare IP-afleiding en vergrendeling van lopende inzendingen; geen log van persoonsgegevens |
| `src/lib/contact-email.server.ts` — nieuw | Twee minimale e-mails opmaken, directe Resend HTTPS-aanroepen, time-outs, idempotentiesleutels en gesaneerde resultaten; servervariabelen pas tijdens uitvoering lezen |
| `src/lib/contact.functions.ts` — nieuw | Serverfuncties voor tijdelijk formuliertoken en daadwerkelijke POST-inzending; validatie/beveiliging uitvoeren en volledige, gedeeltelijke en mislukte verzending onderscheiden |
| `src/routes/contact.tsx` | Toelichtingsveld en voorbeeldsucces verwijderen; vier velden en neutrale onderwerpen behouden; serverfunctie koppelen; waarschuwing, verzendstatus, vergrendeling, gedeeltelijke fout en veilige herpoging toevoegen; huidige vormgeving en metadata behouden |
| `src/test/app-routing.test.tsx` | Formuliervalidatietests uit de routingtest halen; bestaande tests voor alle pagina's behouden |
| `src/test/contact-validation.test.ts` — nieuw | Toegestane vier velden, optionele telefoon, concrete lengtelimieten, ongeldige onderwerpen, controltekens en expliciete afwijzing van extra `message` testen |
| `src/test/contact-security.test.ts` — nieuw | Limiet 5/15 minuten, verlopen/ongeldig token, honeypot, cacheverval en gelijktijdige herinzending testen |
| `src/test/contact-email.test.ts` — nieuw | Exact toegestane payloads, generieke ontvangstbevestiging, vast Reply-To, geen gezondheidsinhoud/aanvraaglogs, idempotentie en fout/partiële/succesresultaten testen met gesimuleerde Resend-antwoorden |
| `docs/contact-email-resend.md` — nieuw | Hostinger-instelling zonder geheime waarden; persoonsgegevens, US-doorgifte, bewaarbeleidcontrole, limiterbeperkingen, verzendstatus en DNS-tabel met uitsluitend geverifieerde waarden documenteren |
| `AGENTS.md` | Eén architectuurregel: contactverzending server-only, strikte gegevenslijst, geen ruwe aanvraag-/providerlogs en expliciete resultaatstatussen |

**Niet aanpassen:** `package.json`, `bun.lock`, `vite.config.ts`, `src/start.ts`, `src/server.ts`, gegenereerde routebestanden, andere pagina's, logo's of foto's. De bestaande pakketten volstaan; configuratieafwijkingen op Hostinger worden eerst besproken en niet stilzwijgend opgelost door extra wijzigingen.

## 8. Controles en afzonderlijke goedkeuringen

1. Eerst dit plan beoordelen, de exacte Resend DNS-records aanvullen en de werkruimtebeperking oplossen vóór enige code-implementatie.
2. Voor codewerk controleren of GitHub-updates op Hostinger automatisch publiceren. Als dat zo is: eerst een afzonderlijke reviewwerkwijze afspreken; geen commits naar een automatisch publicerende gekoppelde tak zonder akkoord.
3. Na toestemming en oplossing van bovenstaande blokkades: code plus gerichte tests, geen echte e-mails vanuit tests of preview en geen automatische publicatie.
4. Servergeheimen en uitsluitend goedgekeurde nieuwe DNS-records pas na afzonderlijk akkoord instellen. Bestaande Hostinger-mail blijft behouden.
5. Na afzonderlijk akkoord voor echte testverzending: een niet-medisch fictief contactverzoek op de Hostinger-testomgeving uitvoeren; beide berichten in de aangewezen mailboxen controleren, Reply-To controleren en een mislukte/partiële verzending testen. Pas dan is de centrale flow daadwerkelijk geverifieerd.
6. Livegang vereist een apart akkoord en beoordeling van de privacy-informatie/DPA; planakkoord is geen publicatie- of DNS-toestemming.

**Open punten:** exacte Resend DNS-records; huidige automatische Hostinger-deploymentinstelling; betrouwbare Hostinger-proxy/IP-informatie; huidige beperking op implementatie zonder Cloud in deze werkruimte. Er wordt geen implementatie gestart zolang die punten de gekozen aanpak blokkeren.