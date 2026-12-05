import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PostCard from "@/components/ui/PostCard";
import { ENTITIES, type EntityKind, getEntity, getEntityPath, getEntityPosts } from "@/lib/entities";
import { SITE } from "@/lib/utils";

export interface EntityPageProps {
    params: Promise<{ slug: string }>;
}

export function getEntityStaticParams(kind: EntityKind) {
    return ENTITIES.filter((entity) => entity.kind === kind).map(({ slug }) => ({ slug }));
}

export async function getEntityMetadata(kind: EntityKind, { params }: EntityPageProps): Promise<Metadata> {
    const { slug } = await params;
    const entity = getEntity(kind, slug);
    if (!entity) return {};
    return {
        title: entity.name,
        description: entity.capsule,
        alternates: { canonical: SITE.url + getEntityPath(entity) },
    };
}

export default async function EntityHub({ kind, params }: EntityPageProps & { kind: EntityKind }) {
    const { slug } = await params;
    const entity = getEntity(kind, slug);
    if (!entity) notFound();

    const url = SITE.url + getEntityPath(entity);
    const posts = getEntityPosts(entity);
    const name = entity.name;
    const isPlayer = kind === "players";
    const description = entity.capsule;
    const breadcrumbs = [
        { name: "Home", url: SITE.url },
        { name: entity.coverageLabel, url: SITE.url + entity.coveragePath },
        { name, url },
    ];

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": isPlayer ? "Person" : "SportsTeam",
                "@id": url + "#entity",
                name,
                description,
                url,
                ...(isPlayer ? { jobTitle: `Basketball ${entity.facts.Position.toLowerCase()}` } : { sport: "Basketball" }),
            }} />
            <BreadcrumbJsonLd items={breadcrumbs} />
            <Breadcrumbs items={[{ label: entity.coverageLabel, href: entity.coveragePath }, { label: name }]} />
            <header className="mb-8">
                <h1 className="font-display text-3xl font-extrabold text-text md:text-4xl">{name}</h1>
                <p className="mt-3 max-w-3xl text-text-muted">{description}</p>
            </header>
            <section className="mb-10 rounded-2xl border border-border bg-surface p-6" aria-labelledby="profile-facts">
                <h2 className="font-display text-xl font-bold" id="profile-facts">Profile</h2>
                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                    {Object.entries(entity.facts).map(([label, value]) => (
                        <div key={label}>
                            <dt className="text-sm font-semibold text-text-muted">{label}</dt>
                            <dd className="mt-1">{value}</dd>
                        </div>
                    ))}
                </dl>
            </section>
            <section aria-labelledby="entity-stories">
                <h2 className="mb-4 font-display text-xl font-bold" id="entity-stories">Related articles</h2>
                {posts.length > 0 ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post, i) => <PostCard key={post.slug} post={post} priority={i < 3} />)}
                    </div>
                ) : (
                    <p className="text-text-muted">
                        Explore the wider <Link className="text-accent underline" href={entity.coveragePath}>{entity.coverageLabel}</Link> coverage.
                    </p>
                )}
            </section>
        </div>
    );
}
