import SiteShell from "@/components/SiteShell";
import { buildMetadata } from "@/lib/site";

// Root layout del sitio en español (/).
export const metadata = buildMetadata("es");
export { viewport } from "@/lib/site";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="es">{children}</SiteShell>;
}
