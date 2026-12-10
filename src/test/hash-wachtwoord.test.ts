import { readFile } from "node:fs/promises";
import { scrypt } from "node:crypto";
import { describe, expect, it } from "vitest";
import { hashWachtwoord } from "../../scripts/hash-wachtwoord.mjs";

const TEST_WACHTWOORD = "een voldoende lang en fictief testwachtwoord";

describe("beheerderswachtwoord hashing", () => {
  it("maakt een scrypt-hash met de vastgelegde parameters en zonder platte tekst", async () => {
    const wachtwoord = Buffer.from(TEST_WACHTWOORD, "utf8");

    const hash = await hashWachtwoord(wachtwoord);

    expect(hash).toMatch(/^scrypt\$32768\$8\$1\$[\w-]{22}\$[\w-]{86}$/);
    expect(hash).not.toContain(TEST_WACHTWOORD);
    expect(wachtwoord.toString("utf8")).not.toContain(TEST_WACHTWOORD);
  });

  it("gebruikt een nieuw willekeurig zout voor hetzelfde wachtwoord", async () => {
    const eerste = await hashWachtwoord(Buffer.from(TEST_WACHTWOORD, "utf8"));
    const tweede = await hashWachtwoord(Buffer.from(TEST_WACHTWOORD, "utf8"));

    expect(eerste).not.toBe(tweede);
  });

  it("weigert een wachtwoord met minder dan twaalf tekens", async () => {
    const wachtwoord = Buffer.from("veeltekort", "utf8");

    await expect(hashWachtwoord(wachtwoord)).rejects.toThrow("Gebruik minimaal 12 tekens.");
    expect(wachtwoord.toString("utf8")).not.toContain("veeltekort");
  });

  it("bevat geen databasetoegang, standaardwachtwoord of bestandsopslag", async () => {
    const bron = await readFile(`${process.cwd()}/scripts/hash-wachtwoord.mjs`, "utf8");

    expect(bron).not.toMatch(/mysql2|process\.env|writeFile|appendFile|createWriteStream/);
    expect(bron).not.toMatch(/wachtwoord\s*=\s*["'][^"']+["']/);
  });

  it("geeft NFC- en NFD-varianten van een wachtwoord met accenten dezelfde afgeleide sleutel", async () => {
    const nfc = "café crème brûlée".normalize("NFC");
    const nfd = nfc.normalize("NFD");
    expect(nfc).not.toBe(nfd);

    const hash = await hashWachtwoord(Buffer.from(nfd, "utf8"));
    const [, n, r, p, zout = "", sleutel] = hash.split("$");
    const verwacht = await new Promise<Buffer>((resolve, reject) =>
      scrypt(Buffer.from(nfc, "utf8"), Buffer.from(zout, "base64url"), 64,
        { N: Number(n), r: Number(r), p: Number(p), maxmem: 64 * 1024 * 1024 },
        (fout, resultaat) => (fout ? reject(fout) : resolve(resultaat))),
    );
    expect(verwacht.toString("base64url")).toBe(sleutel);
  });

  it("telt een decomposed accentteken als één teken voor de minimumlengte", async () => {
    const elfTekens = "éééééééééée".normalize("NFD");
    await expect(hashWachtwoord(Buffer.from(elfTekens, "utf8"))).rejects.toThrow("Gebruik minimaal 12 tekens.");
    const twaalf = "ééééééééééée".normalize("NFD");
    await expect(hashWachtwoord(Buffer.from(twaalf, "utf8"))).resolves.toMatch(/^scrypt\$32768\$8\$1\$/);
  });

  it("normaliseert beide terminalinvoeren naar NFC vóór vergelijking", async () => {
    const bron = await readFile(`${process.cwd()}/scripts/hash-wachtwoord.mjs`, "utf8");
    expect(bron).toContain('Buffer.from(tekens.join("").normalize("NFC"), "utf8")');
  });
});
