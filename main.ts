// Lets the wallet deliver its morning-after verdict into the entry file.
import fs from "node:fs";
import path from "node:path";

const walletVerdict = {
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  characterCap: 200,
  confession:
    "Yesterday I held $2,400; rent took $1,850 at midnight, the $189 'basically free' sneakers took the rest, and now I guard $11.38 and three expired coupons like heirlooms.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("confession must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("confession must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`confession exceeds ${cap} characters`);
  }
  return trimmed;
}

function deliverVerdict(): void {
  const text = validate(walletVerdict.confession, walletVerdict.characterCap);
  fs.mkdirSync(path.dirname(walletVerdict.destination), { recursive: true });
  fs.writeFileSync(walletVerdict.destination, `${text}\n`, "utf8");
}

deliverVerdict();
