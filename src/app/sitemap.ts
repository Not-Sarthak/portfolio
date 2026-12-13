import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";

const DESIGN_DIR = path.join(process.cwd(), "src", "components", "design");

// Same discovery rule as /lab/[slug]: every .tsx in the design folder that exports `meta`.
function experimentSlugs(): string[] {
  if (!fs.existsSync(DESIGN_DIR)) return [];
  return fs
    .readdirSync(DESIGN_DIR)
    .filter((f) => f.endsWith(".tsx"))
    .filter((f) => fs.readFileSync(path.join(DESIGN_DIR, f), "utf8").includes("export const meta"))
    .map((f) => f.replace(/\.tsx$/, ""))
    .sort();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => new URL(p, DATA.url).toString();

  return [
    { url: url("/"), priority: 1 },
    { url: url("/lab"), priority: 0.8 },
    { url: url("/wins"), priority: 0.6 },
    ...experimentSlugs().map((slug) => ({ url: url(`/lab/${slug}`), priority: 0.5 })),
  ];
}
