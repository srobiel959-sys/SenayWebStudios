import { RootShell, rootMetadata, rootViewport } from "@/components/RootShell";

export const metadata = rootMetadata("sv");
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="sv">{children}</RootShell>;
}
