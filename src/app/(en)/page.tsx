import Home from "@/components/pages/Home";
import { pageMetadata } from "@/data/page-metadata";

export const metadata = pageMetadata("/", "en");
export default function Page() { return <Home />; }
