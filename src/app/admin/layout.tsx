import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Maitrii Infotech",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg px-4 py-10 text-fg sm:px-8 md:px-12">
      <div className="mx-auto max-w-6xl">{children}</div>
    </div>
  );
}
