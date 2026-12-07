import Publications from "@/components/pages/Publications";
import { pageMetadata } from "@/data/page-metadata";

export const metadata = pageMetadata("/publications", "en");
export default function Page() { return <Publications />; }
