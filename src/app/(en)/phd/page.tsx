import PhD from "@/components/pages/PhD";
import { pageMetadata } from "@/data/page-metadata";

export const metadata = pageMetadata("/phd", "en");
export default function Page() { return <PhD />; }
