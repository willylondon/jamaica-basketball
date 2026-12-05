import EntityHub, { type EntityPageProps, getEntityMetadata, getEntityStaticParams } from "@/components/entity-hub";

export const dynamicParams = false;

export function generateStaticParams() {
    return getEntityStaticParams("players");
}

export function generateMetadata(props: EntityPageProps) {
    return getEntityMetadata("players", props);
}

export default function Page({ params }: EntityPageProps) {
    return <EntityHub kind="players" params={params} />;
}
