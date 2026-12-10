import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

const projectRoot = process.cwd();
const migratiePad = path.join(projectRoot, "db", "migraties");

async function leesMigratie(bestandsnaam: string): Promise<string> {
  return readFile(path.join(migratiePad, bestandsnaam), "utf8");
}

async function productieBronbestanden(map: string): Promise<string[]> {
  const ingangen = await readdir(map, { withFileTypes: true });
  const genest = await Promise.all(
    ingangen.map(async (ingang): Promise<string[]> => {
      const volledigPad = path.join(map, ingang.name);
      if (ingang.isDirectory()) return productieBronbestanden(volledigPad);
      if (!/\.(?:ts|tsx|js|jsx|mjs)$/.test(ingang.name)) return [];
      if (/\.(?:test|spec)\.[a-z]+$/.test(ingang.name)) return [];
      return [volledigPad];
    }),
  );
  return genest.flat();
}

describe("handmatige databasemigraties", () => {
  it("maakt in twee migraties precies de vijf goedgekeurde tabellen in de juiste volgorde", async () => {
    const eerste = await leesMigratie("001_berichten.sql");
    const tweede = await leesMigratie("002_beheer.sql");
    const tabellen = [...`${eerste}\n${tweede}`.matchAll(/CREATE TABLE IF NOT EXISTS (\w+)/gi)].map(
      (treffer) => treffer[1],
    );

    expect(tabellen).toEqual([
      "schema_migraties",
      "berichten",
      "beheerders",
      "beheer_sessies",
      "login_pogingen",
    ]);
    expect(eerste).toContain("VALUES ('001_berichten', UTC_TIMESTAMP(3))");
    expect(tweede).toContain("VALUES ('002_beheer', UTC_TIMESTAMP(3))");
  });

  it("gebruikt InnoDB, utf8mb4, UTC-velden en de beoogde relaties en indexen", async () => {
    const eerste = await leesMigratie("001_berichten.sql");
    const tweede = await leesMigratie("002_beheer.sql");
    const gecombineerd = `${eerste}\n${tweede}`;

    expect(gecombineerd.match(/ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci/g)).toHaveLength(5);
    expect(eerste).toContain("inhoud JSON NOT NULL");
    expect(eerste).toContain("INDEX idx_berichten_publicatie (status, start_utc, einde_utc)");
    expect(eerste).toContain("INDEX idx_berichten_gewijzigd (gewijzigd_utc, id)");
    expect(eerste).toContain("einde_utc IS NULL OR start_utc IS NULL OR einde_utc > start_utc");
    expect(tweede).toContain("FOREIGN KEY (beheerder_id) REFERENCES beheerders (id)");
    expect(tweede).toContain("ON DELETE CASCADE");
    expect(tweede).toContain("CONSTRAINT uq_beheerders_email UNIQUE (email)");
    expect(tweede).toContain("INDEX idx_beheer_sessies_verloopt (verloopt_utc)");
    expect(tweede).toContain("INDEX idx_login_pogingen_bijgewerkt (bijgewerkt_utc)");
  });

  it("behoudt beide exacte MariaDB-validatieregels ondanks de phpMyAdmin-parserwaarschuwing", async () => {
    const eerste = (await leesMigratie("001_berichten.sql")).replace(/\s+/g, " ");

    expect(eerste).toContain(
      "CONSTRAINT chk_berichten_link CHECK ( (link_url IS NULL AND link_tekst IS NULL AND nieuw_tabblad = 0) OR (link_url IS NOT NULL AND link_tekst IS NOT NULL) )",
    );
    expect(eerste).toContain(
      "CONSTRAINT chk_berichten_publicatieperiode CHECK ( einde_utc IS NULL OR start_utc IS NULL OR einde_utc > start_utc )",
    );
    expect(eerste.match(/CONSTRAINT chk_berichten_(?:link|publicatieperiode) CHECK/g)).toHaveLength(2);
  });

  it("bevat geen destructieve schema- of bevoegdhedencommando's", async () => {
    const gecombineerd = `${await leesMigratie("001_berichten.sql")}\n${await leesMigratie("002_beheer.sql")}`;

    expect(gecombineerd).not.toMatch(/\b(?:DROP|TRUNCATE|ALTER|RENAME|GRANT|REVOKE)\b/i);
    expect(gecombineerd).not.toMatch(/CREATE\s+(?:USER|DATABASE)/i);
  });
});

describe("geen schemawijzigingen tijdens applicatie-runtime", () => {
  it("vindt geen DDL of migratie-uitvoering in productiecode", async () => {
    const mappen = ["src/lib", "src/routes", "src/components", "src/data"].map((map) =>
      path.join(projectRoot, map),
    );
    const bestanden = (
      await Promise.all(mappen.map((map) => productieBronbestanden(map)))
    ).flat();
    bestanden.push(path.join(projectRoot, "src", "start.ts"), path.join(projectRoot, "src", "server.ts"));

    for (const bestand of bestanden) {
      const bron = await readFile(bestand, "utf8");
      expect(bron, bestand).not.toMatch(
        /\b(?:CREATE|ALTER|DROP|TRUNCATE|RENAME)\s+(?:TABLE|DATABASE|SCHEMA|INDEX)\b|\b(?:GRANT|REVOKE)\b/i,
      );
      expect(bron, bestand).not.toMatch(/db\/migraties|001_berichten|002_beheer/);
    }
  });
});
