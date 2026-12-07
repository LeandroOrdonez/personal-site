import Ideas from "@/components/pages/Ideas";
import { pageMetadata } from "@/data/page-metadata";

export const metadata = pageMetadata("/ideas", "en");
export default function Page() { return <Ideas />; }
