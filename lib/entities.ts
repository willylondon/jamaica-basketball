import { getPublishedPosts } from "@/lib/content";
import { slugify } from "@/lib/utils";

export type EntityKind = "players" | "teams";

export interface BasketballEntity {
    kind: EntityKind;
    slug: string;
    name: string;
    capsule: string;
    facts: Record<string, string>;
    tags?: string[];
    coveragePath: string;
    coverageLabel: string;
}

export const ENTITIES: BasketballEntity[] = [
    {
        kind: "players",
        slug: "norman-powell",
        name: "Norman Powell",
        capsule: "Norman Powell is an NBA guard who represents Jamaica in international basketball. He debuted against Barbados in August 2025 and scored 34 points against Costa Rica the next day. That overtime win helped Jamaica reach the FIBA World Cup Americas Qualifiers for the first time. He played for the Chicago Bulls in November 2026.",
        facts: { Position: "Guard", International: "Jamaica senior men", "Club in November 2026": "Chicago Bulls" },
        coveragePath: "/category/player-spotlight",
        coverageLabel: "Player Spotlight",
    },
    {
        kind: "players",
        slug: "kofi-cockburn",
        name: "Kofi Cockburn",
        capsule: "Kofi Cockburn is a Jamaican centre who played for the Hiroshima Dragonflies in Japan’s B.League Premier in December 2026. He also represented Jamaica in the FIBA Basketball World Cup 2027 Americas Qualifiers. His club reports and Jamaica’s qualifying coverage document his work in two different competitions.",
        facts: { Position: "Centre", International: "Jamaica senior men", "Club in December 2026": "Hiroshima Dragonflies" },
        coveragePath: "/category/player-spotlight",
        coverageLabel: "Player Spotlight",
    },
    {
        kind: "players",
        slug: "chase-audige",
        name: "Chase Audige",
        capsule: "Chase Audige is a guard who represented Jamaica in the FIBA Basketball World Cup 2027 Americas Qualifiers. He played six games in that qualifying campaign. In November 2026 his Spanish club, San Pablo Burgos, announced he would join Jamaica for the AmeriCup pre-qualifiers in Managua, where Jamaica won its group.",
        facts: { Position: "Guard", International: "Jamaica senior men", "Club in November 2026": "San Pablo Burgos" },
        coveragePath: "/category/player-spotlight",
        coverageLabel: "Player Spotlight",
    },
    {
        kind: "players",
        slug: "triston-mcdonald",
        name: "Triston McDonald",
        capsule: "Triston McDonald is a guard who represented Jamaica at under-17 and under-20 level. The University of West Georgia announced him in its November 2026 signing class for NCAA Division I men’s basketball. The university said he was joining the Wolves from IX International, following his appearances on Jamaica’s youth teams.",
        facts: { Position: "Guard", International: "Jamaica under-17 and under-20", "Signing announced November 2026": "University of West Georgia" },
        coveragePath: "/category/player-spotlight",
        coverageLabel: "Player Spotlight",
    },
    {
        kind: "teams",
        slug: "jamaica-mens-national-team",
        name: "Jamaica Men’s National Team",
        capsule: "Jamaica’s senior men’s national basketball team represents the country in FIBA competition. It reached the FIBA World Cup Americas Qualifiers for the first time through the August 2025 pre-qualifiers. In November 2026 it won all three games in Managua to earn a place in the FIBA AmeriCup 2029 Qualifiers.",
        facts: { Sport: "Basketball", "Represents": "Jamaica", Level: "Senior men" },
        tags: ["Jamaica Men's National Team", "Jamaica Senior Men's National Team"],
        coveragePath: "/category/national-team",
        coverageLabel: "National Team",
    },
    {
        kind: "teams",
        slug: "jamaica-womens-national-team",
        name: "Jamaica Women’s National Team",
        capsule: "Jamaica’s senior women’s national basketball team represents Jamaica in international five-on-five basketball. The federation coverage lists the FIBA CBC Women’s Championship as a senior women’s competition. Jamaica also has a separate women’s 3x3 national programme. The women’s basketball hub covers those two formats and the domestic competition context.",
        facts: { Sport: "Basketball", "Represents": "Jamaica", Level: "Senior women, five-on-five" },
        tags: ["Jamaica Women's National Team", "Jamaica Senior Women's National Team", "CBC Women's Championship"],
        coveragePath: "/leagues/womens-basketball",
        coverageLabel: "Women’s Basketball",
    },
];

export function getEntityPath(entity: BasketballEntity) {
    return `/${entity.kind}/${entity.slug}`;
}

export function getEntity(kind: EntityKind, slug: string) {
    return ENTITIES.find((entity) => entity.kind === kind && entity.slug === slug);
}

export function getEntityPosts(entity: BasketballEntity) {
    const tagKey = (tag: string) => slugify(tag.replace(/[’']/g, ""));
    const tags = new Set([entity.name, ...(entity.tags ?? [])].map(tagKey));
    return getPublishedPosts().filter((post) => post.tags.some((tag) => tags.has(tagKey(tag))));
}
