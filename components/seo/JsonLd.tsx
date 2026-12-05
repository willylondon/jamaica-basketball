import { SITE } from "@/lib/utils";

interface JsonLdProps {
    data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function OrganizationJsonLd() {
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "NewsMediaOrganization",
                "@id": ORG_ID,
                name: SITE.name,
                url: SITE.url,
                description: SITE.description,
                areaServed: { "@type": "Country", name: "Jamaica" },
                knowsAbout: [
                    "Jamaica Basketball",
                    "Jamaica Basketball Association (JABA)",
                    "ISSA Schoolboys and Schoolgirls Basketball",
                    "National Basketball League (NBL) Jamaica",
                    "FIBA AmeriCup",
                    "FIBA Basketball World Cup Qualifiers",
                    "FIBA 3x3 Basketball",
                ],
                logo: {
                    "@type": "ImageObject",
                    url: `${SITE.url}/logo.jpg`,
                },
                sameAs: [SITE.socials.instagram, SITE.socials.tiktok].filter(Boolean),
            }}
        />
    );
}

export function WebSiteJsonLd() {
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": WEBSITE_ID,
                name: SITE.name,
                url: SITE.url,
                inLanguage: "en-JM",
                publisher: { "@id": ORG_ID },
                potentialAction: {
                    "@type": "SearchAction",
                    target: `${SITE.url}/search?q={search_term_string}`,
                    "query-input": "required name=search_term_string",
                },
            }}
        />
    );
}

export function ArticleJsonLd({
    title,
    description,
    url,
    image,
    datePublished,
    dateModified,
    author,
    section,
    tags,
}: {
    title: string;
    description: string;
    url: string;
    image: string;
    datePublished: string;
    dateModified?: string;
    author: string;
    section?: string;
    tags?: string[];
}) {
    const isOrgAuthor =
        author.trim().toLowerCase() === "jamaica basketball" ||
        author.trim().toLowerCase() === "jamaica basketball team";

    const authorNode = isOrgAuthor
        ? { "@type": "Organization", "@id": ORG_ID, name: author }
        : { "@type": "Person", name: author, worksFor: { "@id": ORG_ID } };

    const aboutEntities = [
        { "@type": "Thing", name: "Basketball in Jamaica" },
        ...(tags?.slice(0, 5).map((tag) => ({ "@type": "Thing", name: tag })) ?? []),
    ];

    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "NewsArticle",
                mainEntityOfPage: { "@type": "WebPage", "@id": url },
                headline: title,
                description,
                url,
                inLanguage: "en-JM",
                ...(section ? { articleSection: section } : {}),
                about: aboutEntities,
                image: image.startsWith("http") ? image : `${SITE.url}${image}`,
                datePublished,
                dateModified: dateModified || datePublished,
                author: authorNode,
                publisher: {
                    "@type": "NewsMediaOrganization",
                    "@id": ORG_ID,
                    name: SITE.name,
                    url: SITE.url,
                    logo: {
                        "@type": "ImageObject",
                        url: `${SITE.url}/logo.jpg`,
                    },
                },
            }}
        />
    );
}

export function CollectionPageJsonLd({
    name,
    description,
    url,
}: {
    name: string;
    description: string;
    url: string;
}) {
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "CollectionPage",
                "@id": `${url}#webpage`,
                name,
                description,
                url,
                inLanguage: "en-JM",
                isPartOf: { "@id": WEBSITE_ID },
                about: { "@type": "Thing", name: "Basketball in Jamaica" },
            }}
        />
    );
}

export function SportsLeagueJsonLd({
    name,
    description,
    url,
    teams,
}: {
    name: string;
    description: string;
    url: string;
    teams?: readonly string[];
}) {
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "SportsOrganization",
                "@id": `${url}#league`,
                name,
                description,
                url,
                sport: "Basketball",
                areaServed: { "@type": "Country", name: "Jamaica" },
                ...(teams && teams.length > 0
                    ? {
                          member: teams.map((team) => ({
                              "@type": "SportsTeam",
                              name: team,
                              sport: "Basketball",
                          })),
                      }
                    : {}),
            }}
        />
    );
}

export function BreadcrumbJsonLd({
    items,
}: {
    items: { name: string; url: string }[];
}) {
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: items.map((item, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: item.name,
                    item: item.url,
                })),
            }}
        />
    );
}
