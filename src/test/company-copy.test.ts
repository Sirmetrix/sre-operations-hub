import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { SITE, localBusinessJsonLd } from "@/lib/site";

// Company founded 2024; the 12+ years is owner Rahul Chouhan's field
// experience. Copy must never imply the company itself is 12+ years old.
const COPY_FILES = [
  "src/lib/i18n.tsx",
  "src/components/site/Sections.tsx",
  "src/routes/__root.tsx",
  "src/routes/index.tsx",
  "src/routes/about.tsx",
];

describe("company age vs owner experience copy", () => {
  it("records founded 2024 separately from owner experience", () => {
    expect(SITE.founded).toBe(2024);
    expect(SITE.ownerExperienceYears).toBe(12);
    expect(localBusinessJsonLd.foundingDate).toBe("2024");
  });

  it("never claims the company has traded/relied-on for 12+ years", () => {
    const banned = [
      /more than 12 years[^"]*relied on us/i,
      /for over \$\{SITE\.\w+\} years, \$\{SITE\.name\} has supplied/i,
      /grown over \{SITE\.\w+\}\+ years/i,
      /12\+ years supplying/i,
      /12\+ years, 180\+ sites/i,
      /12 से अधिक वर्षों से[^"]*भरोसा करते आए हैं/,
      /"Years of trust"/,
      /"वर्षों का भरोसा"/,
    ];
    for (const file of COPY_FILES) {
      const text = readFileSync(resolve(file), "utf8");
      for (const pattern of banned) {
        expect(text, `${file} matches ${pattern}`).not.toMatch(pattern);
      }
    }
  });

  it("states founded 2024 and attributes 12+ years to the owner (EN + HI)", () => {
    const i18n = readFileSync(resolve("src/lib/i18n.tsx"), "utf8");
    expect(i18n).toContain("Founded in 2024");
    expect(i18n).toContain("Rahul Chouhan, who brings 12+ years of industry experience");
    expect(i18n).toContain("2024 में स्थापित");
    expect(i18n).toContain("राहुल चौहान को इस क्षेत्र में 12+ वर्षों का अनुभव है");
    const about = readFileSync(resolve("src/routes/about.tsx"), "utf8");
    expect(about).toContain("Founded in 2024 and led by Rahul Chouhan");
  });
});
