// The official sources the site points to. Used by the calculator pages, About and the Tax Guides page.
// Server-side only (reads the file system at build time to find optional logo files).
import { existsSync } from "node:fs";
import path from "node:path";

export type OfficialSourceId = "fbr" | "iris" | "pakistan-code";

export const officialSources: {
  id: OfficialSourceId;
  name: string;
  text: string;
  href: string;
}[] = [
  {
    id: "fbr",
    name: "Federal Board of Revenue",
    text: "Pakistan's official source for income tax information, notifications and publications.",
    href: "https://www.fbr.gov.pk/",
  },
  {
    id: "iris",
    name: "FBR IRIS portal",
    text: "The FBR's online system for registration and income tax returns.",
    href: "https://iris.fbr.gov.pk/",
  },
  {
    id: "pakistan-code",
    name: "Pakistan Code",
    text: "Federal laws published by the Ministry of Law and Justice, including the Income Tax Ordinance, 2001.",
    href: "https://pakistancode.gov.pk/",
  },
];

/**
 * Path of a logo file for a source, if one was added to public/sources/ (fbr.svg, iris.svg, pakistan-code.svg;
 * .png and .webp also work). Without a file the pages show a plain icon. Logos are only shown when the owner
 * supplies the files, so nothing is drawn or copied here.
 */
export function sourceLogo(id: OfficialSourceId): string | null {
  for (const ext of ["svg", "png", "webp"]) {
    if (existsSync(path.join(process.cwd(), "public", "sources", `${id}.${ext}`))) return `/sources/${id}.${ext}`;
  }
  return null;
}
