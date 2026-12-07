import SiteShell from "@/components/SiteShell";
import { buildMetadata } from "@/lib/site";

// Root layout del sitio en inglés (/en).
export const metadata = buildMetadata("en");
export { viewport } from "@/lib/site";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
