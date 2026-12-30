import { guestbookEnabled } from "@/lib/guestbook-enabled";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Guestbook from "./guestbook";

export const metadata: Metadata = {
    title: "Guestbook",
    description: "Leave a note. Sign in with GitHub, and it stays here for good.",
    alternates: { canonical: "/guestbook" },
}

export default function GuestbookPage() {
    if (!guestbookEnabled) notFound();
    return <Guestbook />
}
