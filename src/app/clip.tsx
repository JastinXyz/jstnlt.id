"use client";

import { useEffect, useRef } from "react";

const START = 6000; // when `rise` in demos.module.css brings the video in, 50% of 12 seconds

/* A cut from a real video, kept in step with the CSS loop around it. It loads and plays only while
   on screen; the section's pause switch and reduced motion leave the current frame or the poster. */
export function PixelInsideClip() {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current!;
        const result = video.parentElement!;
        const pause = video.closest("section")?.querySelector<HTMLInputElement>("[data-pause]");
        let visible = false;
        let timer = 0;
        const sync = () => {
            clearTimeout(timer);
            const loop = result.getAnimations()[0]; // none with reduced motion
            if (!visible || pause?.checked || !loop) return video.pause();
            video.preload = "auto";
            const at = (Number(loop.currentTime) % 12000) - START;
            if (at < 0) {
                video.pause();
                video.currentTime = 0;
                timer = window.setTimeout(sync, -at);
            } else if (!(at / 1000 >= video.duration)) {
                video.currentTime = at / 1000;
                video.play().catch(() => {});
            }
        };
        const seen = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        });
        seen.observe(result.parentElement!);
        pause?.addEventListener("change", sync);
        result.addEventListener("animationiteration", sync);
        return () => {
            clearTimeout(timer);
            seen.disconnect();
            pause?.removeEventListener("change", sync);
            result.removeEventListener("animationiteration", sync);
        };
    }, []);

    return (
        <video
            ref={ref}
            className="-mb-px block min-h-0 w-full flex-1 object-cover object-bottom"
            src="/pixel-inside.mp4"
            poster="/pixel-inside.webp"
            muted
            playsInline
            preload="none"
        />
    );
}
