import About from "@/components/pages/About";
import { pageMetadata } from "@/data/page-metadata";

export const metadata = pageMetadata("/about", "en");
export default function Page() { return <About />; }
