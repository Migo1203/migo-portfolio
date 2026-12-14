import { siteConfig } from "@/config/site";
import { sitePath } from "@/lib/site-path";
import { entryHref, type Entry } from "@/lib/journal";
import type { Person } from "@/lib/people";
import { workHref, type Work } from "@/lib/work";

const absolute = (path: string) => new URL(path, siteConfig.siteUrl).toString();

const organization = {
  "@type": "Person",
  "@id": absolute(sitePath("#migo")),
  name: siteConfig.name,
  url: absolute(sitePath()),
  image: absolute(siteConfig.socialImage),
  email: siteConfig.email || undefined,
  sameAs: siteConfig.socials
    .filter((social) => social.href.startsWith("http"))
    .map((social) => social.href),
};

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "首页", path: sitePath() }, ...items].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": absolute(sitePath("#website")),
      name: siteConfig.name,
      url: absolute(sitePath()),
      description: siteConfig.description,
      inLanguage: siteConfig.language,
      publisher: { "@id": absolute(sitePath("#migo")) },
    },
  ],
});

export const workSchema = (work: Work, image: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      name: `${work.data.title}: ${work.data.headline}`,
      description: work.data.summary,
      image: absolute(image),
      dateCreated: String(work.data.year),
      url: absolute(workHref(work)),
      creator: { "@id": absolute(sitePath("#migo")) },
    },
    organization,
    breadcrumbs([
      { name: "Projects", path: sitePath("projects/") },
      { name: work.data.title, path: workHref(work) },
    ]),
  ],
});

export const articleSchema = (entry: Entry, authors: Person[], image?: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: entry.data.title,
      description: entry.data.description,
      image: image ? absolute(image) : undefined,
      datePublished: entry.data.date.toISOString(),
      dateModified: (entry.data.updated ?? entry.data.date).toISOString(),
      author: authors.map((person) => ({ "@type": "Person", name: person.data.name })),
      publisher: organization,
      mainEntityOfPage: absolute(entryHref(entry)),
      inLanguage: siteConfig.language,
    },
    breadcrumbs([
      { name: "Journal", path: "/journal/" },
      { name: entry.data.title, path: entryHref(entry) },
    ]),
  ],
});
