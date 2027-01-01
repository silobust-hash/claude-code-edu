import type { MetadataRoute } from "next";
import { lessons } from "@/data/lessons";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://edu.silronomu.com";
// Shared layout, entity links, and AI labor-practice guidance changed on this date.
const SCHEMA_UPDATE_DATE = new Date("2027-01-01");

export default function sitemap(): MetadataRoute.Sitemap {
  let latestSiteUpdate = SCHEMA_UPDATE_DATE;

  const lessonEntries = Object.values(lessons).map((lesson) => {
    const phase = Number(String(lesson.id).split("-")[0]);
    const lessonUpdate = lesson.updatedAt ? new Date(lesson.updatedAt) : SCHEMA_UPDATE_DATE;
    const effectiveDate = lessonUpdate > SCHEMA_UPDATE_DATE ? lessonUpdate : SCHEMA_UPDATE_DATE;
    if (effectiveDate > latestSiteUpdate) {
      latestSiteUpdate = effectiveDate;
    }
    return {
      url: `${SITE_URL}/lessons/${lesson.id}`,
      lastModified: effectiveDate,
      changeFrequency: "monthly" as const,
      priority: phase >= 1 && phase <= 3 ? 0.8 : 0.6,
    };
  });

  return [
    {
      url: SITE_URL,
      lastModified: latestSiteUpdate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/curriculum`,
      lastModified: latestSiteUpdate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/lessons`,
      lastModified: latestSiteUpdate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: latestSiteUpdate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...lessonEntries,
  ];
}
