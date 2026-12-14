/** Public medical sources cited by the urgency rules and the education page. */
export const SOURCES = {
  "nice-ng12": {
    publisher: "NICE",
    title: "Suspected cancer: recognition and referral (NG12) — Breast cancer",
    url: "https://www.nice.org.uk/guidance/ng12",
  },
  "nhs-symptoms": {
    publisher: "NHS",
    title: "Symptoms of breast cancer in women",
    url: "https://www.nhs.uk/conditions/breast-cancer-in-women/symptoms-of-breast-cancer-in-women/",
  },
  "nhs-lump": {
    publisher: "NHS",
    title: "Breast lumps",
    url: "https://www.nhs.uk/symptoms/breast-lump/",
  },
  "nhs-breast-pain": {
    publisher: "NHS",
    title: "Breast pain",
    url: "https://www.nhs.uk/symptoms/breast-pain/",
  },
  "nhs-mastitis": {
    publisher: "NHS",
    title: "Mastitis",
    url: "https://www.nhs.uk/conditions/mastitis/",
  },
  "who-factsheet": {
    publisher: "World Health Organization",
    title: "Breast cancer — fact sheet",
    url: "https://www.who.int/news-room/fact-sheets/detail/breast-cancer",
  },
  "acs-signs": {
    publisher: "American Cancer Society",
    title: "Breast Cancer Signs and Symptoms",
    url: "https://www.cancer.org/cancer/types/breast-cancer/screening-tests-and-early-detection/breast-cancer-signs-and-symptoms.html",
  },
  "nci-breast": {
    publisher: "National Cancer Institute",
    title: "Breast Cancer — Patient Version",
    url: "https://www.cancer.gov/types/breast",
  },
} as const;

export type SourceId = keyof typeof SOURCES;
