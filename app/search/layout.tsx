import type { Metadata } from "next";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
    title: "Search",
    description: "Search Jamaica Basketball news, features, and league coverage.",
    robots: {
        index: false,
        follow: true,
    },
    alternates: {
        canonical: `${SITE.url}/search`,
    },
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
    return children;
}
