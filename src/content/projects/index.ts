import type { Locale } from "../../i18n/types";

export const projectIds = ["ai-search-assistant","bab-sharqi","promate","o-matcha","reefi","al-qadsiah-store","daffah","alrajhi-watches","safeside","arasco","munfarid","infinity-docs","baria","neoxero","bazar","brainbox","senor","zeyada","education-market","sukarah","infinity-electronics","infinity-beauty","infinity-sports","alnassr","alsaif","al-diriyah","atlas-erp","inin-sport","leen-world","maden-florist","aljazea-pharmacy","on-ecommerce","imdb-stream","viva","youtube-clone","nexton-ecommerce","reeq-al-nahl","sakib","nannocare","beans-united","foushi-events","yumauth","charlottesweets","athar","cosmoscope","webmonster","qafalah-alayman","nectar","legends","products-dashboard"];

function simplifyModules(glob: Record<string, any>) {
  const result: Record<string, any> = {};
  for (const [path, mod] of Object.entries(glob)) {
    const match = path.match(/\/([a-z0-9_-]+)\.ts$/i);
    if (match) result[match[1] as string] = mod;
  }
  return result;
}

export const projectModules = {
  ar: simplifyModules(import.meta.glob("./ar/*.ts", { eager: true })),
  en: simplifyModules(import.meta.glob("./en/*.ts", { eager: true })),
} as const satisfies Record<Locale, Record<string, any>>;
