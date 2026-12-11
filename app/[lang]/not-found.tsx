import Link from "next/link";
import { EmblemOrbit } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="grid place-items-center py-20 text-center">
      <EmblemOrbit size={180} className="text-ink/70" />
      <p className="eyebrow mt-8 ltr">Error 404 · r &gt; 25 r₀</p>
      <h1 className="mt-4 font-display text-4xl">
        This page left orbit.
        <span lang="ar" className="mt-2 block text-3xl text-muted">
          خرجت هذه الصفحة من مدارها.
        </span>
      </h1>
      <div className="mt-10 flex justify-center gap-3">
        <Link href="/en" className="rounded-xl bg-accent px-6 py-2.5 font-medium text-accent-ink hover:opacity-90">
          Home
        </Link>
        <Link href="/ar" lang="ar" className="rounded-full border border-line-strong px-6 py-2.5 font-medium hover:border-accent">
          الرئيسية
        </Link>
      </div>
    </div>
  );
}
