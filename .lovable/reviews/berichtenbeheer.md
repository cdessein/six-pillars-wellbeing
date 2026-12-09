# Sanitas Berichtenbeheer — architectuuranalyse

## Gecontroleerd
- Actieve branch: `feature/berichtenbeheer`; geen wijzigingen bij aanvang.
- Het project gebruikt React, TypeScript, TanStack Start en Nitro. Er is nog geen databaseclient, loginmodule of sessieopslag aanwezig.
- `src/start.ts` bevat bestaande CSRF-bescherming voor serverfuncties. Deze moet intact blijven.
- `src/contact.ts` bevat de bestaande server-side Resend-integratie. Deze valt buiten deze opdracht en wordt niet aangepast.
- De homepage staat in `src/routes/index.tsx` en heeft eigen SEO-metadata.
- `vite.config.ts` gebruikt de Lovable-configuratie zonder expliciete Node-serverinstelling. Dit bewijst niet dat de huidige Hostinger-deployment verkeerd is: de uiteindelijke Hostinger-buildinstellingen zijn hier niet zichtbaar.

## Haalbaarheid en huidige beperking
Een dynamische berichtenmodule met MySQL is technisch mogelijk in een echte Node.js 22-serveromgeving. Na de eenmalige installatie kunnen berichten zonder nieuwe deployment worden aangepast.

Volgens het aangeleverde testdocument zijn `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` en `DB_PASSWORD` inmiddels bij Hostinger ingesteld en is de applicatie daar opnieuw gebouwd en gestart. De variabelen en database zijn in deze werkruimte niet beschikbaar. De werkelijke MySQL-bereikbaarheid en de query `SELECT 1 AS database_connected` zijn daardoor nog niet uitgevoerd of bevestigd. Ook de productie-startopdracht en eventuele afwijkende buildinstellingen zijn hier niet zichtbaar.

Daarnaast vereist deze Lovable-werkruimte het activeren van Lovable Cloud voordat nieuwe backendfunctionaliteit wordt geïmplementeerd. Dat conflicteert met jouw opdracht om uitsluitend de bestaande Hostinger-server en database te gebruiken. Daarom wordt Cloud niet geactiveerd en worden hier geen nieuwe database- of loginfuncties gebouwd. Dit is een beperking van deze werkruimte, niet van TanStack Start of Hostinger zelf. Een werkende Hostinger-only implementatie kan dus nog niet worden opgeleverd vanuit deze opdracht.

## Begrensde connectiviteitstest — nog niet geïmplementeerd
- `mysql2` is niet aanwezig in `package.json`; er is geen dependency toegevoegd.
- De gevraagde test zou uitsluitend `SELECT 1 AS database_connected` uitvoeren, zonder tabellen, migraties, CRUD, beheer of login.
- Een tijdelijke testroute mag nooit onbeveiligd publiek database-informatie teruggeven. Een aparte `DB_TEST_TOKEN` in Hostinger of een eenmalige uitvoering via de Hostinger-terminal zijn daarvoor de beoogde opties; de gebruikerskeuze is nog open.
- De beoogde uitkomsten zijn `DATABASE_CONNECTED`, `DATABASE_CONNECTION_FAILED` en `DATABASE_CONFIGURATION_MISSING`, zonder credentials of verbindingsdetails in antwoorden of logs.
- Er zijn geen serverbestanden, websitebestanden, dependencies of databasegegevens gewijzigd. De daadwerkelijke test moet op Hostinger draaien, waar de vijf omgevingsvariabelen beschikbaar zijn.

## Voorgestelde inrichting voor Hostinger
- Een MySQL-database met aparte tabellen voor berichten, beheerders, intrekbare sessies en begrenzing van loginpogingen. Geen patiëntgegevens.
- Berichten: unieke ID, titel, veilige opgemaakte inhoud, optionele externe URL en linktekst, nieuw-tabbladkeuze, status, begin/einde en aanmaak-/wijzigingsdatum. Index op status en publicatieperiode.
- Alleen parameterized queries; databasegegevens uitsluitend in server-side omgevingsvariabelen.
- Een bestaande onderhouden beveiligingsbibliotheek voor wachtwoordhashing en sessies, te selecteren na bevestiging van de Node-configuratie. Geen eigen cryptografie, geen openbare registratie en geen standaardwachtwoord.
- Elke beheeractie controleert opnieuw de sessie en beheerdersbevoegdheid. Cookies zijn HttpOnly, Secure op HTTPS en SameSite; uitloggen trekt de sessie in. Loginpogingen worden duurzaam begrensd, niet uitsluitend in servergeheugen.
- Beperkte tekstbewerking met alinea's, vet en opsommingen; geen willekeurige HTML. Servervalidatie en veilige weergave van de toegestane structuur.
- Externe links accepteren alleen HTTP/HTTPS. Bij een nieuw tabblad wordt `noopener noreferrer` gebruikt.
- Publicatietijden worden geïnterpreteerd in Europe/Brussels en opgeslagen als UTC. De behandeling van dubbelzinnige of niet-bestaande tijden bij zomer-/wintertijd wordt expliciet gevalideerd.
- Publiek zichtbaar: status gepubliceerd, starttijd bereikt en eindtijd nog niet bereikt of ontbrekend. Concepten en gedeactiveerde berichten zijn nooit publiek leesbaar.
- Homepagegegevens komen tijdens gebruik uit de database, niet tijdens de build. Na beheeracties worden gegevens opnieuw opgehaald; de publieke sectie controleert ook periodiek de geldigheid. Geen langdurige gedeelde cache die wijzigingen verbergt.
- Een databasefout breekt niet de bestaande homepage: de berichtenmodule toont geen verouderde berichten en beheer toont een duidelijke fout.

## Voorgenomen bestanden — nog niet aangemaakt of aangepast
- `src/routes/beheer.tsx`: beveiligd berichtenoverzicht en bewerkformulier, eigen metadata en uitsluiting van de sitemap.
- Een afzonderlijke openbare loginpagina voor beheer, met eigen metadata en uitsluiting van de sitemap.
- `src/components/berichten/`: herbruikbare publieke berichtenweergave en veilige tekstweergave.
- `src/lib/berichten-schema.ts`: gedeelde invoervalidatie en publicatieregels.
- `src/lib/berichten.functions.ts`: publieke leesfunctie en afzonderlijke beveiligde beheeracties.
- Server-only database-, authenticatie- en queryhelpers onder `src/lib/`.
- `src/routes/index.tsx`: uitsluitend toevoeging van de berichtenweergave; bestaande inhoud en SEO blijven behouden.
- `db/`: niet-destructieve initialisatie/migraties, zonder bestaande tabellen te overschrijven.
- `docs/`: Hostinger-configuratie, backup/migratieprocedure en eenmalige aanmaak van de eerste beheerder.
- `src/test/`: tests voor CRUD, statussen, concrete publicatiegrenzen, Brusselse tijdzone, externe links, validatie, sessies en ongeautoriseerde acties.
- `package.json` en de gebruikte lockfile: alleen noodzakelijke database-, authenticatie- en tekstbewerkingsafhankelijkheden.
- `AGENTS.md`: regels voor de nieuwe module zodra de implementatie werkelijk wordt toegevoegd.

## Nog nodig bij Hostinger
1. Bevestigen dat MySQL beschikbaar is en de Node-app verbinding mag maken; versie, host/poort, database en vereiste TLS-instellingen vaststellen. Geen credentials in chat.
2. De werkelijke build- en startopdracht en eventuele Nitro-configuratie bevestigen.
3. Een backup maken en de nieuwe tabellen eerst in een aparte testdatabase initialiseren.
4. Alleen server-side databaseconfiguratie en benodigde beveiligingssecrets instellen.
5. De eerste persoonlijke beheerder via een eenmalige, niet-publieke installatieprocedure aanmaken; geen accountgegevens in GitHub.
6. Na installatie de volledige flow op een testomgeving verifiëren: inloggen, concept opslaan, wijzigen, publiceren, publiek teruglezen, deactiveren, verwijderen en uitloggen.

## Resultaat van deze beurt
Alleen analyse uitgevoerd en deze review plus de taaklijst toegevoegd. Geen functionele websitewijzigingen, databasewijzigingen, nieuwe afhankelijkheden, Cloud-activering of publicatie. Er zijn geen implementatietests of productiebuild uitgevoerd: er is nog geen module om te testen. De bestaande contact- en e-mailwerking is niet gewijzigd.

## Definitief goedgekeurde aanscherpingen
- De loginbegrenzing vertrouwt nooit blindelings de eerste waarde van `X-Forwarded-For` of een andere bezoekersheader. Op de afzonderlijke Hostinger-testapp wordt vastgesteld welke proxyinformatie betrouwbaar is; een vervalste header wordt expliciet getest.
- De testomgeving krijgt `noindex, nofollow` via HTML-meta en/of `X-Robots-Tag`. `robots.txt` blokkeert crawling niet, zodat zoekmachines die instructie kunnen lezen. Productie behoudt exact haar huidige robots.txt en indexeringsgedrag.
- MySQL-bevoegdheden blijven de primaire SQL-beveiliging. De geplande test op DDL-commando’s in de broncode is alleen een aanvullende controle en geen sluitend bewijs.

## Stap 1 — uitgevoerd
- Alleen `mysql2` toegevoegd als nieuwe runtimeafhankelijkheid.
- `src/lib/db.server.ts` bevat een luie, server-only verbindingspool. Alle vijf databasevariabelen worden pas bij het eerste queryverzoek uit `process.env` gelezen.
- Queries gebruiken `execute(statement, parameters)` met `multipleStatements: false`; tijdstippen worden als UTC verwerkt.
- Ontbrekende of ongeldige configuratie en databasefouten geven `null` terug. De latere publieke berichtenlezer kan daardoor alleen het berichtenblok weglaten zonder de rest van de homepage te breken.
- Foutlogging bevat geen credentials, verbindingsdetails of berichtinhoud. Er zijn nog geen routes, schermen, tabellen, migraties, logins of productie deployments toegevoegd.
