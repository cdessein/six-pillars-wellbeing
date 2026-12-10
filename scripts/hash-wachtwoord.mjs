#!/usr/bin/env node

import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const MINIMUM_WACHTWOORDLENGTE = 12;
const SCRYPT_N = 32_768;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SLEUTELLENGTE = 64;
const ZOUTLENGTE = 16;

/** Normaliseert naar Unicode NFC, retourneert uitsluitend een scrypt-hash en wist de aangeleverde buffer daarna. */
export async function hashWachtwoord(wachtwoord) {
  if (!Buffer.isBuffer(wachtwoord)) {
    throw new TypeError("Het wachtwoord moet als Buffer worden aangeleverd.");
  }

  const genormaliseerd = Buffer.from(wachtwoord.toString("utf8").normalize("NFC"), "utf8");
  wachtwoord.fill(0);

  const aantalTekens = [...genormaliseerd.toString("utf8")].length;
  if (aantalTekens < MINIMUM_WACHTWOORDLENGTE) {
    genormaliseerd.fill(0);
    throw new Error("Gebruik minimaal 12 tekens.");
  }

  const zout = randomBytes(ZOUTLENGTE);
  let afgeleideSleutel;
  try {
    afgeleideSleutel = await scrypt(genormaliseerd, zout, SLEUTELLENGTE, {
      N: SCRYPT_N,
      r: SCRYPT_R,
      p: SCRYPT_P,
      maxmem: 64 * 1024 * 1024,
    });
  } finally {
    genormaliseerd.fill(0);
  }

  return [
    "scrypt",
    SCRYPT_N,
    SCRYPT_R,
    SCRYPT_P,
    zout.toString("base64url"),
    Buffer.from(afgeleideSleutel).toString("base64url"),
  ].join("$");
}

function leesVerborgenWachtwoord(prompt) {
  if (!process.stdin.isTTY || !process.stdout.isTTY || !process.stdin.setRawMode) {
    throw new Error("Voer dit script uit in een interactieve terminal; gebruik geen pipes of argumenten.");
  }

  process.stdout.write(prompt);
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.setEncoding("utf8");

  return new Promise((resolve, reject) => {
    let tekens = [];

    const stop = () => {
      process.stdin.off("data", verwerkInvoer);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      tekens = [];
    };

    const verwerkInvoer = (invoer) => {
      for (const teken of invoer) {
        if (teken === "\u0003") {
          stop();
          process.stdout.write("\n");
          reject(new Error("Afgebroken."));
          return;
        }

        if (teken === "\r" || teken === "\n") {
          const resultaat = Buffer.from(tekens.join("").normalize("NFC"), "utf8");
          stop();
          process.stdout.write("\n");
          resolve(resultaat);
          return;
        }

        if (teken === "\u007f" || teken === "\b") {
          tekens.pop();
          continue;
        }

        if (teken >= " " && teken !== "\u007f") tekens.push(teken);
      }
    };

    process.stdin.on("data", verwerkInvoer);
  });
}

async function main() {
  const wachtwoord = await leesVerborgenWachtwoord("Nieuw beheerderswachtwoord (minimaal 12 tekens): ");
  let bevestiging;
  try {
    bevestiging = await leesVerborgenWachtwoord("Herhaal het wachtwoord: ");
    if (!wachtwoord.equals(bevestiging)) throw new Error("De wachtwoorden zijn niet gelijk.");

    const hash = await hashWachtwoord(wachtwoord);
    process.stdout.write(`${hash}\n`);
  } finally {
    wachtwoord.fill(0);
    bevestiging?.fill(0);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    process.stderr.write(`Fout: ${error instanceof Error ? error.message : "onbekende fout"}\n`);
    process.exitCode = 1;
  });
}
