import fields from "@/assets/home/fields.webp";
import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };
export const viewport: Viewport = { themeColor: "#fcfcfa" };

/* The home page's own field, with nobody in it. */
export default function NotFound() {
  return (
    <div className="home flex min-h-svh flex-col bg-paper font-display text-base/6 text-ink">
      <main className="mx-auto w-full max-w-270 px-5 pt-14 pb-10 sm:pt-24">
        <p className="text-md/7 text-neutral">404</p>
        <h1 className="mt-1 text-[34px]/10 font-semibold tracking-[-0.02em] sm:text-[40px]/11">Nobody’s here</h1>
        <p className="mt-4 max-w-[32em] text-md/7 text-pretty text-muted">
          This page doesn’t exist. The link may be old or mistyped.
        </p>
        <Link href="/" className="mt-5 inline-block py-1 text-md/7 font-semibold text-accent underline-offset-4 hover:underline">
          Go to the home page
        </Link>
      </main>

      <Image
        className="min-h-65 w-full grow basis-0 object-cover object-[4%_100%] mix-blend-multiply"
        src={fields}
        alt="Painting of empty rice fields with a hut, a palm tree and a volcano"
        sizes="100vw"
      />
    </div>
  );
}
