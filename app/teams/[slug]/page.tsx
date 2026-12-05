import EntityHub, { type EntityPageProps, getEntityMetadata, getEntityStaticParams } from "@/components/entity-hub";

export const dynamicParams = false;

export function generateStaticParams() {
    return getEntityStaticParams("teams");
}

export function generateMetadata(props: EntityPageProps) {
    return getEntityMetadata("teams", props);
}

export default function Page({ params }: EntityPageProps) {
    return <EntityHub kind="teams" params={params} />;
}
