# Sanitas Berichtenbeheer — database-installatie

## Reikwijdte

Deze handleiding hoort bij de voorbereiding van de database op `feature/berichtenbeheer`. De migraties worden **niet door de applicatie uitgevoerd**. Ze moeten handmatig en in de vastgelegde volgorde via phpMyAdmin worden toegepast. Er is bij het opstellen geen SQL uitgevoerd en geen database of hostinginstelling gewijzigd.

## 1. Databasestructuur

De twee migraties maken samen uitsluitend deze vijf tabellen:

| Tabel | Doel | Belangrijkste gegevens en relaties |
| --- | --- | --- |
| `berichten` | Websiteberichten en publicatieperiode | `titel`, gestructureerde `inhoud` als JSON, optionele link, status, UTC-publicatievelden; indexen voor publicatie en wijzigingsvolgorde |
| `beheerders` | Expliciet aangemaakte beheeraccounts | Uniek e-mailadres, uitsluitend een scrypt-hash, actief-status en UTC-tijden |
| `beheer_sessies` | Intrekbare beheerderssessies | Alleen een SHA-256-tokenhash; verwijzing naar `beheerders` met `ON DELETE CASCADE`; verloop- en activiteitstijden |
| `login_pogingen` | Server-side loginbegrenzing | Gehashte limietsleutel, teller, tijdvenster, blokkade en opschoningsindex |
| `schema_migraties` | Handmatig toegepaste migratieversies | Unieke versienaam en UTC-tijdstip van toepassing |

Alle tabellen gebruiken InnoDB, `utf8mb4` en `utf8mb4_unicode_ci`. Technische hashes gebruiken `ascii_bin`. Datums en tijden zijn `DATETIME(3)` en bevatten UTC; de applicatie levert deze waarden expliciet aan. `einde_utc` is exclusief. Een ontbrekende `start_utc` betekent vanaf publicatie, een ontbrekende `einde_utc` betekent zonder gepland einde.

## 2. MariaDB-compatibiliteit

Hostinger Web- en Cloudhosting gebruikt MariaDB. Controleer vóór de installatie in phpMyAdmin:

```sql
SELECT VERSION();
SHOW GRANTS FOR CURRENT_USER();
```

Deze migraties vereisen **MariaDB 10.2.7 of nieuwer**: `CHECK`-beperkingen worden afgedwongen vanaf 10.2.1 en de `JSON`-alias werd geïntroduceerd in 10.2.7. Gebruik bij voorkeur een door MariaDB ondersteunde versie. De werkelijke testdatabaseversie is bij het opstellen nog niet ingezien.

Compatibiliteitsaandachtspunten:

- In MariaDB is `JSON` een alias voor `LONGTEXT COLLATE utf8mb4_bin`, geen binair MySQL-JSON-formaat. MariaDB voegt automatisch een `JSON_VALID`-controle toe. De applicatie moet later nog steeds het toegestane inhoudsformaat, de veldlengtes en de maximale berichtgrootte valideren.
- De expliciete `CHECK`-beperkingen controleren de samenhang van linkvelden en de publicatieperiode. Ze vervangen geen servervalidatie en geen beperkte databasebevoegdheden.
- De inline SQL-editor van phpMyAdmin kan geldige tabelgebonden `CHECK`-beperkingen in `CREATE TABLE` ten onrechte markeren met onder meer “Een symbool naam werd verwacht” en “Onverwacht begin van opdracht”. Dit is een bekende beperking van de phpMyAdmin-parser, geen MariaDB-syntaxfout. De syntax in migratie 001 is geldig voor MariaDB 12.3.4. Voer het volledige bestand ongewijzigd uit; verwijder de beperkingen niet en verplaats ze niet naar `ALTER TABLE`. Alleen een fout die MariaDB na de uitvoering zelf teruggeeft is een echte migratiefout: stop dan en leg de fout en bestaande structuur vast.
- `DATETIME(3)` bewaart milliseconden maar kent zelf geen tijdzone toe. Alle applicatiecode moet daarom consequent UTC schrijven en Brusselse invoer server-side omrekenen.
- `CREATE TABLE IF NOT EXISTS` controleert niet of een reeds bestaande tabel de juiste definitie heeft. Gebruik deze eerste migraties daarom alleen op de lege testdatabase. Vergelijk bij een onderbreking eerst de bestaande structuur; voer niet zomaar opnieuw uit.
- De migraties bevatten geen verwijder-, leeggooi-, gebruikers- of rechtencommando's. De broncodetest op DDL is alleen aanvullend; databasebevoegdheden blijven de primaire beveiliging.

## 3. Test en productie gescheiden houden

| Instelling | Testomgeving | Productie |
| --- | --- | --- |
| Applicatie | Afzonderlijke Hostinger Web App op `test.praktijksanitas.be` | Bestaande applicatie; geen wijziging in deze fase |
| Database | Afzonderlijke, aanvankelijk lege testdatabase | Nog niet configureren |
| Databasegebruiker | Alleen toegang tot de testdatabase | Later afzonderlijk instellen |
| `DB_HOST` | `127.0.0.1` | Bij dezelfde Hostinger Node.js-architectuur later eveneens bevestigen |
| `DB_PORT` | `3306` | `3306`, later bevestigen |
| Resend | Geen nieuwe configuratie voor deze database-installatie | Bestaande integratie blijft ongewijzigd |

Voor de testapp zijn deze server-side variabelen vereist:

```text
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=<volledige_testdatabasenaam>
DB_USER=<volledige_testdatabasegebruiker>
DB_PASSWORD=<eigen_sterk_database_wachtwoord>
```

`127.0.0.1` volgt Hostingers specifieke Node.js-handleiding voor een applicatie en database binnen dezelfde hostingomgeving. Gebruik niet `localhost`: Node.js 17 en nieuwer kan dit daar naar IPv6 `::1` laten resolveren, wat Hostinger als een niet-toegestane databaseclient behandelt. De extern getoonde `srv….hstgr.io`-hostname is bedoeld voor externe verbindingen en is hiermee niet onderling verwisselbaar.

Sla geen waarden op in Git, gebruik geen `VITE_`-prefix en plaats geen geheimen in terminalcommando's of deze handleiding. Variabelen worden in het Hostinger-dashboard van de betreffende Web App ingesteld. Na een wijziging moet de applicatie opnieuw worden gestart.

## 4. Bevoegdheden

Controleer eerst met `SHOW GRANTS FOR CURRENT_USER();` welke rechten beschikbaar zijn.

- **Handmatige migratie:** een gebruiker met voldoende rechten om de vijf tabellen en hun relaties/indexen te maken en de twee versieregels in `schema_migraties` toe te voegen. Gebruik hiervoor phpMyAdmin, niet de applicatiepool.
- **Applicatie tijdens normaal gebruik:** uitsluitend `SELECT`, `INSERT`, `UPDATE` en `DELETE` op de Sanitas-tabellen. Geen `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `GRANT` of algemene serverrechten.
- Als Hostinger geen afzonderlijke beperkte gebruikers kan verlenen, gebruik dan minimaal een afzonderlijke database met een eigen gebruiker die geen toegang heeft tot andere databases. De applicatie voert nooit DDL uit. Beperkte rechten blijven het streven; de DDL-broncodetest is geen vervanging daarvoor.

## 5. Migraties handmatig toepassen

Voer deze stappen pas uit na afzonderlijke goedkeuring van de voorbereide bestanden:

1. Controleer dat phpMyAdmin de **lege testdatabase** toont en maak een back-up/export van de beginstand.
2. Controleer de MariaDB-versie en databasebevoegdheden zoals hierboven.
3. Open `db/migraties/001_berichten.sql`, controleer de inhoud en voer het volledige bestand uit op de testdatabase.
4. Controleer dat zowel `schema_migraties` als `berichten` bestaat en dat versie `001_berichten` is geregistreerd.
5. Open daarna `db/migraties/002_beheer.sql` en voer het volledige bestand uit op dezelfde testdatabase.
6. Stop bij een fout. Pas geen tabellen handmatig aan om een mislukte migratie te maskeren; leg de fout en bestaande structuur eerst vast.

De volgorde is verplicht: **001 daarna 002**. Migratie 002 verwacht dat `schema_migraties` al bestaat.

## 6. Eerste beheerder veilig aanmaken

Er is geen standaardbeheerder en geen standaardwachtwoord. Het script maakt geen databaseverbinding en voegt zelf geen account toe.

1. Voer op een vertrouwde computer met Node.js 22 in de projectmap uit:

   ```bash
   node scripts/hash-wachtwoord.mjs
   ```

2. Typ een uniek wachtwoord van minimaal 12 tekens en herhaal het. De invoer is verborgen en wordt vóór vergelijking en hashing genormaliseerd naar Unicode NFC. Geef het wachtwoord nooit als commando-argument of via een pipe door.
3. Het script toont uitsluitend een hash in de vorm `scrypt$N$r$p$salt$hash`. Bewaar het platte wachtwoord alleen in een geschikte wachtwoordkluis; het staat niet in de hash en wordt niet in een bestand geschreven.
4. Voeg in phpMyAdmin handmatig één beheerder toe. Vervang het e-mailadres en de tijdelijke hash-aanduiding door je eigen gegevens voordat je de SQL uitvoert:

   ```sql
   INSERT INTO beheerders (
     email,
     wachtwoord_hash,
     actief,
     aangemaakt_utc,
     gewijzigd_utc
   ) VALUES (
     'jouw-beheerdersadres@voorbeeld.be',
     'PLAATS_HIER_DE_ZONDER_AANHALINGSTEKENS_GEKOPIEERDE_HASH',
     1,
     UTC_TIMESTAMP(3),
     UTC_TIMESTAMP(3)
   );
   ```

5. Bewaar de wachtwoordhash uitsluitend in de tabel `beheerders` en verwijder eventuele tijdelijke kopieën elders. Alleen deze hash is nodig voor de latere login. Deel noch het wachtwoord noch databasecredentials in chat, Git of logs.

Voor een latere wachtwoordwijziging wordt dezelfde hashprocedure gebruikt; daarna moeten bestaande sessies van die beheerder worden ingetrokken zodra de authenticatie is geïmplementeerd.

## 7. Installatie controleren

Controleer na de handmatige migraties in phpMyAdmin:

```sql
SHOW TABLES;
SELECT * FROM schema_migraties ORDER BY versie;
SELECT id, email, actief, aangemaakt_utc FROM beheerders;
```

Verwacht precies de vijf genoemde tabellen en de versies `001_berichten` en `002_beheer`. Controleer met `SHOW CREATE TABLE berichten;`, `SHOW CREATE TABLE beheer_sessies;` en `SHOW CREATE TABLE login_pogingen;` ook de JSON-/CHECK-definities, foreign key en indexen. Controleer dat `beheerders.wachtwoord_hash` uitsluitend een `scrypt$...`-hash bevat en geen plat wachtwoord.

De huidige voorbereiding bevat nog geen login, sessie-afhandeling of publieke berichtenlezing. Een geslaagde database-installatie is daarom nog geen end-to-end-test van Berichtenbeheer. Die volgt pas na de overige goedgekeurde implementatiestappen op de afzonderlijke testapp.
