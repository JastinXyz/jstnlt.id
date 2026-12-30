import ContributionGraph from "@/components/contribution-graph";
import affandra from "@/assets/home/affandra.webp";
import cazh from "@/assets/home/cazh.webp";
import fields from "@/assets/home/fields.webp";
import eventCodeColab from "@/assets/home/event-code-colab.webp";
import eventHimtec from "@/assets/home/event-himtec.webp";
import eventLks from "@/assets/home/event-lks.webp";
import hero from "@/assets/home/hero.webp";
import { DrizzleLogo, ExpressLogo, FastifyLogo, McpLogo, NestLogo } from "@/components/tool-logos";
import { getContributions, getRepos } from "@/lib/github";
import {
    type Icon,
    IconAccessPoint,
    IconArrowUpRight,
    IconAward,
    IconBrandAws,
    IconBrandDiscord,
    IconBrandDocker,
    IconBrandGithub,
    IconBrandGolang,
    IconBrandInertia,
    IconBrandJavascript,
    IconBrandLaravel,
    IconBrandLinkedin,
    IconBrandLivewire,
    IconBrandMongodb,
    IconBrandMysql,
    IconBrandNextjs,
    IconBrandNodejs,
    IconBrandPhp,
    IconBrandReact,
    IconBrandReactNative,
    IconBrandTailwind,
    IconBrandTypescript,
    IconBrandWhatsapp,
    IconBucket,
    IconBulb,
    IconDatabase,
    IconDeviceMobile,
    IconFileCv,
    IconGitMerge,
    IconLayout,
    IconMail,
    IconMailbox,
    IconMasksTheater,
    IconMessages,
    IconMovie,
    IconPlayerPause,
    IconPlayerPlay,
    IconSql,
    IconStack2,
    IconSteeringWheel,
} from "@tabler/icons-react";
import type { Viewport } from "next";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { FanaDemo, HematRumahDemo, MoreplayDemo, PixelInsideDemo } from "./demos";

export const revalidate = 3600;

/* this page stays light in both themes, so the browser bar does too */
export const viewport: Viewport = { themeColor: "#fcfcfa" };

const EMAIL = "me@jstnlt.id";

const links = [
    { icon: IconFileCv, label: "CV", href: "/jastin-linggar-tama-cv.pdf" },
    { icon: IconBrandGithub, label: "GitHub", href: "https://github.com/JastinXyz" },
    { icon: IconBrandLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jastinlinggartama" },
    { icon: IconMail, label: "Email", href: `mailto:${EMAIL}` },
];

type Work = { icon: Icon; name: string; year: string; text: string; tools: string; demo: () => ReactNode; mat: string; href?: string };

/* `mat` is the colour under the animation, taken from the hero painting. */
const work: Work[] = [
    {
        icon: IconDeviceMobile,
        name: "moreplay",
        year: "2026",
        text: "Lets an AI assistant use your Android phone. Once it has done a task, you can replay the steps without it.",
        tools: "TypeScript, MCP, adb",
        demo: MoreplayDemo,
        mat: "bg-sky",
        href: "https://github.com/JastinXyz/moreplay",
    },
    {
        icon: IconMailbox,
        name: "fana",
        year: "2026",
        text: "Throwaway email for test suites. Your test waits until the mail lands, then reads the login code from the API.",
        tools: "Hono, Next.js, Postgres",
        demo: FanaDemo,
        mat: "bg-field",
        href: "https://github.com/JastinXyz/fana",
    },
    {
        icon: IconBulb,
        name: "HematRumah",
        year: "2026",
        text: "Tells you when your home suddenly uses more water or power. My team built it in 13 hours and won HIMTEC 2026. I did the API and the AI features.",
        tools: "Express, MySQL",
        demo: HematRumahDemo,
        mat: "bg-hill",
    },
    {
        icon: IconMovie,
        name: "pixel-inside",
        year: "2026",
        text: "A skill for coding agents. Name an accident, and the agent makes a pixel-art video of it from code. Mine got over 3 million Instagram views in a month.",
        tools: "Agent skill, JavaScript",
        demo: PixelInsideDemo,
        mat: "bg-sky",
        href: "https://github.com/JastinXyz/pixel-inside",
    },
];

/* `repo` swaps the written star count for the live one when GitHub answers. */
const otherProjects = [
    {
        icon: IconBrandDiscord,
        name: "Katla",
        text: "A word game bot for Discord, in Indonesian",
        metric: "1,000+ servers",
        href: "https://top.gg/bot/1089062830243856425",
    },
    {
        icon: IconLayout,
        name: "Discord landing page",
        text: "A free template for people who make Discord bots",
        metric: "120 stars",
        repo: "JastinXyz/discord-bot-landing-page-web",
        href: "https://github.com/JastinXyz/discord-bot-landing-page-web",
    },
    {
        icon: IconBrandWhatsapp,
        name: "ckptw",
        text: "A framework for WhatsApp bots that I maintained from 2022 to 2025",
        metric: "86 stars",
        repo: "Mengkodingan/ckptw",
        href: "https://github.com/Mengkodingan/ckptw",
    },
    {
        icon: IconBucket,
        name: "s3-explorer",
        text: "Manage your S3 files in the browser. The server never stores your keys.",
        metric: "2026",
        href: "https://github.com/JastinXyz/s3-explorer",
    },
];

/* gold, silver and bronze, dark enough to read as lines on paper */
const medals: Record<string, string> = { "1st place": "#b07d00", "2nd place": "#767e88", "3rd place": "#a8622f" };

const awards: {
    name: string;
    rank: string;
    year: string;
    text: string;
    logo: StaticImageData;
}[] = [
    {
        name: "LKS National, Web Technologies",
        logo: eventLks,
        rank: "Top 4 in Indonesia, Medallion for Excellence",
        year: "2024",
        text: "A game in plain JavaScript, a speed test, and a course app in Laravel and React.",
    },
    {
        name: "HIMTEC Hackathon",
        logo: eventHimtec,
        rank: "1st place",
        year: "2026",
        text: "HematRumah, a home energy app our team of three built in 13 hours. I wrote the API and the AI part.",
    },
    {
        name: "LKS Banyumas, IT Software Solution for Business",
        logo: eventLks,
        rank: "1st place",
        year: "2025",
        text: "A hotel management desktop app in C#, on a database I designed first.",
    },
    {
        name: "Code Colab Hackathon",
        logo: eventCodeColab,
        rank: "3rd place",
        year: "2024",
        text: "A site where people review and rate small businesses, designed and built by our team.",
    },
    {
        name: "LKS Central Java, Web Technologies",
        logo: eventLks,
        rank: "1st place",
        year: "2024",
        text: "A game in plain JavaScript and a gaming platform in Laravel and React.",
    },
    {
        name: "LKS Banyumas, Web Technologies",
        logo: eventLks,
        rank: "1st place",
        year: "2024",
        text: "A travel destination API in Laravel and its site in Next.js.",
    },
    {
        name: "LKS Banyumas, Web Technologies",
        logo: eventLks,
        rank: "2nd place",
        year: "2023",
        text: "A culinary API in Laravel with a Tailwind CSS frontend.",
    },
];

/* Each logo in its own brand colour, darkened where the original is too pale for paper. */
const tools: { group: string; items: [Icon | typeof NestLogo, string, string][] }[] = [
    {
        group: "Languages",
        items: [
            [IconBrandGolang, "Go", "#007d9c"],
            [IconBrandTypescript, "TypeScript", "#3178c6"],
            [IconBrandPhp, "PHP", "#6a6ea8"],
            [IconBrandJavascript, "JavaScript", "#a07d00"],
            [IconSql, "SQL", "#336791"],
        ],
    },
    {
        group: "Backend",
        items: [
            [IconBrandLaravel, "Laravel", "#e0301e"],
            [IconAccessPoint, "Echo", "#00808f"],
            [IconBrandNodejs, "Node.js", "#3c873a"],
            [NestLogo, "NestJS", "#e0234e"],
            [ExpressLogo, "Express", "#26282c"],
            [FastifyLogo, "Fastify", "#26282c"],
            [McpLogo, "MCP", "#26282c"],
        ],
    },
    {
        group: "Frontend",
        items: [
            [IconBrandReact, "React", "#0b84a5"],
            [IconBrandReactNative, "React Native", "#0b84a5"],
            [IconBrandNextjs, "Next.js", "#26282c"],
            [IconBrandTailwind, "Tailwind CSS", "#0c8aa8"],
            [IconBrandInertia, "Inertia.js", "#7a45d6"],
            [IconBrandLivewire, "Livewire", "#d6407f"],
        ],
    },
    {
        group: "Data",
        items: [
            [IconDatabase, "PostgreSQL", "#336791"],
            [IconBrandMysql, "MySQL", "#00618a"],
            [IconBrandMongodb, "MongoDB", "#2f8a45"],
            [IconStack2, "Redis", "#c6302b"],
            [IconMessages, "RabbitMQ", "#d9560b"],
            [DrizzleLogo, "Drizzle", "#5d7f00"],
        ],
    },
    {
        group: "Infra",
        items: [
            [IconBrandDocker, "Docker", "#1a7fc4"],
            [IconSteeringWheel, "Kubernetes", "#326ce5"],
            [IconBrandAws, "AWS", "#b86a00"],
            [IconGitMerge, "CI/CD", "#26282c"],
            [IconMasksTheater, "Playwright", "#2b8a3e"],
        ],
    },
];

/* The page is 1040px wide with 20px to spare on each side. */
const shell = "mx-auto max-w-270 px-5";
const meta = "text-[15px] whitespace-nowrap text-neutral tabular-nums";
/* A project's name is a link stretched over the whole project, so the focus ring goes around all of it. */
const cover =
    "transition-colors after:absolute after:rounded-xl hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent";
/* A logo that sits in a line of text, sized by it. */
const inline = "mr-[0.3em] inline-block size-[1.15em] align-[-0.24em]";

/* Other sites and the CV open in a new tab, so this page stays open behind them. */
const newTab = (href: string) => (/^http|\.pdf$/.test(href) ? { target: "_blank", rel: "noopener" } : {});

const Glyph = ({ icon: I, className }: { icon: Icon; className?: string }) => (
    <I size={20} stroke={1.5} className={className} aria-hidden="true" />
);

function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
    return (
        <section className="mt-24 first:mt-14 sm:mt-34 sm:first:mt-20">
            <div className="mb-7 flex justify-between">
                <h2 className="text-[24px]/8 font-semibold">{title}</h2>
                {aside}
            </div>
            {children}
        </section>
    );
}

const paints = { sky: "before:bg-sky-paint", field: "before:bg-field-paint", hill: "before:bg-hill-paint" };

/* Words with a stroke of paint behind them: sky for a workplace, hill for a role, field for a result; `.brush` in globals.css shapes the stroke. */
const Mark = ({ paint, children }: { paint: keyof typeof paints; children: ReactNode }) => (
    <mark className={`brush bg-transparent font-semibold whitespace-nowrap text-inherit ${paints[paint]}`}>{children}</mark>
);

export default async function Home() {
    const [repos, contributions] = await Promise.all([getRepos(), getContributions()]);
    const stars = new Map(repos.map((r) => [r.fullName, r.stars]));

    return (
        <div className="home bg-paper font-display text-base/6 text-ink">
            <header className={`${shell} grid grid-cols-1 items-center gap-6 pt-14 sm:gap-8 wide:grid-cols-[400px_1fr] wide:pt-12`}>
                <div>
                    <h1 className="text-[34px]/10 font-semibold tracking-[-0.02em] whitespace-nowrap sm:text-[40px]/11">Jastin Linggar Tama</h1>
                    <p className="mt-4 max-w-[32em] text-md/7 text-pretty text-muted">
                        I&rsquo;m a product engineer in Purwokerto, Indonesia. At work I build school and payment
                        software in Go, TypeScript and PHP. After hours I make my own tools.
                    </p>
                    <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2" aria-label="Profile links">
                        {links.map((l) => (
                            <a key={l.label} href={l.href} {...newTab(l.href)} className="flex items-center gap-2 py-1 font-medium transition-colors hover:text-accent">
                                <Glyph icon={l.icon} />
                                {l.label}
                            </a>
                        ))}
                    </nav>
                </div>
                {/* multiply drops the picture's own white into the page */}
                <Image
                    className="h-auto w-full max-w-160 mix-blend-multiply"
                    src={hero}
                    priority
                    sizes="(max-width: 960px) 640px, 608px"
                    alt="Painting of Jastin from behind on a stone wall, looking at rice fields and a volcano"
                />
            </header>

            <main className={shell}>
                <Section
                    title="Selected work"
                    aside={
                        <label
                            title="Pause animations"
                            className="relative grid size-8 cursor-pointer place-items-center rounded-lg text-neutral transition-colors hover:text-accent has-focus-visible:outline-2 has-focus-visible:outline-accent motion-reduce:hidden"
                        >
                            <input type="checkbox" data-pause aria-label="Pause animations" className="peer absolute inset-0 m-0 cursor-pointer opacity-0" />
                            <IconPlayerPause size={18} stroke={1.75} className="peer-checked:hidden" aria-hidden="true" />
                            <IconPlayerPlay size={18} stroke={1.75} className="hidden peer-checked:block" aria-hidden="true" />
                        </label>
                    }
                >
                    <div className="space-y-12 wide:space-y-10">
                        {work.map((w) => (
                            <article key={w.name} className="group relative grid grid-cols-1 gap-4 wide:grid-cols-[272px_1fr] wide:gap-8">
                                <div className="flex flex-col pt-2">
                                    <Glyph icon={w.icon} className="text-accent" />
                                    <h3 className="mt-3 flex items-baseline text-[20px]/7 font-semibold">
                                        {w.href ? <a href={w.href} {...newTab(w.href)} className={`${cover} after:inset-0 focus-visible:after:outline-offset-4`}>{w.name}</a> : w.name}
                                        <span className={`${meta} ml-auto font-normal`}>{w.year}</span>
                                    </h3>
                                    <p className="mt-1 text-pretty text-muted">{w.text}</p>
                                    <p className="mt-auto flex items-center justify-between gap-3 pt-4 text-[15px] text-neutral">
                                        {w.tools}
                                        {w.href && <IconArrowUpRight size={20} stroke={1.5} className="flex-none transition-colors group-hover:text-accent" aria-hidden="true" />}
                                    </p>
                                </div>
                                <div className={`-order-1 overflow-hidden rounded-xl px-5 pt-5 sm:px-10 sm:pt-10 wide:order-none ${w.mat}`}>
                                    <w.demo />
                                </div>
                            </article>
                        ))}
                    </div>
                </Section>

                <Section title="Other projects">
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-8 wide:grid-cols-4">
                        {otherProjects.map((o) => {
                            const live = o.repo && stars.get(o.repo);
                            return (
                                <li key={o.name} className="group relative isolate flex flex-col">
                                    <Glyph icon={o.icon} className="mb-3 text-accent" />
                                    <h3 className="font-semibold">
                                        <a
                                            href={o.href} {...newTab(o.href)}
                                            className={`${cover} inline-flex items-center gap-1 after:-inset-3 after:-z-1 after:transition-colors group-hover:after:bg-paper-2`}
                                        >
                                            {o.name}
                                            <IconArrowUpRight
                                                size={18}
                                                stroke={1.75}
                                                className="flex-none text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    </h3>
                                    <p className="mt-0.5 mb-1.5 text-[15px]/[22px] text-pretty text-muted">{o.text}</p>
                                    <span className={`${meta} mt-auto`}>{live ? `${live} stars` : o.metric}</span>
                                </li>
                            );
                        })}
                    </ul>
                </Section>

                {contributions && (
                    <Section title={`${contributions.total.toLocaleString("en-US")} GitHub contributions in the last year`}>
                        {/* both classes release the calendar's scroll reveal: it is simply there */}
                        <div className="is-in no-rise">
                            <ContributionGraph data={contributions} />
                        </div>
                    </Section>
                )}

                <Section title="Experience">
                    {/* roughens the edges of the paint behind the marked words */}
                    <svg width="0" height="0" className="absolute" aria-hidden="true">
                        <filter id="brush" x="-10%" y="-30%" width="120%" height="160%">
                            <feTurbulence type="fractalNoise" baseFrequency=".012 .16" numOctaves="2" seed="4" />
                            <feDisplacementMap in="SourceGraphic" scale="11" xChannelSelector="R" yChannelSelector="G" />
                        </filter>
                    </svg>
                    <div className="isolate space-y-5 bg-paper text-md/8 tracking-[-0.01em] text-pretty sm:text-lg/[38px]">
                        <p>
                            I joined <span className="whitespace-nowrap"><Image src={cazh} alt="" className={`${inline} rounded-[0.24em] mix-blend-multiply`} /><Mark paint="sky">Cazh</Mark></span> in 2024
                            as an intern, building its marketing site. Now I work on the product itself, used by{" "}
                            <Mark paint="field">700+ schools</Mark> and <Mark paint="field">130K+ students</Mark>.
                        </p>
                        <p>
                            In 2025 I came back as a <Mark paint="hill">backend developer</Mark>. I helped start the{" "}
                            <span className="whitespace-nowrap"><IconBrandGolang color="#007d9c" className={inline} aria-hidden="true" />Go</span> service behind the academic system, and
                            reworked notifications that used to go missing whenever every user got one at once.
                        </p>
                        <p>
                            In 2026 I went <Mark paint="hill">fullstack</Mark>. I took charge of that service, helped build its dashboard, and
                            worked on how our AI quiz <Mark paint="field">catches cheating</Mark>. I also built the system that{" "}
                            <Mark paint="field">moves live schools</Mark> off the old platform. If a move fails halfway, it picks up
                            where it stopped.
                        </p>
                        <p>
                            Since October 2026 I am a <Mark paint="hill">product engineer</Mark>. I take a feature from the first line
                            of code to production, across backend, web and mobile, and I test it myself. I also built the backend
                            of a referral program that <Mark paint="field">pays out commissions</Mark>.
                        </p>
                        <p>
                            Since 2022 I also freelance at <span className="whitespace-nowrap"><Image src={affandra} alt="" className={`${inline} rounded-[0.24em] mix-blend-multiply`} /><Mark paint="sky">Affandra</Mark></span>{" "}
                            with a small team. Around <Mark paint="field">500 students</Mark> use our internship tracker every semester,
                            and report every day through a <span className="whitespace-nowrap"><IconBrandWhatsapp color="#1f9d55" className={inline} aria-hidden="true" /><Mark paint="field">WhatsApp bot</Mark></span>.
                            We also made a wedding invitation product, and later rewrote its backend in Go.
                        </p>
                    </div>
                </Section>

                <Section title="Tools">
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-[repeat(5,auto)] sm:justify-between">
                        {tools.map((g) => (
                            <div key={g.group}>
                                <dt className="mb-2 text-[15px] text-neutral sm:mb-3">{g.group}</dt>
                                {g.items.map(([Logo, name, color]) => (
                                    <dd key={name} className="flex items-center gap-2.5 py-1.5 font-medium">
                                        <Logo size={24} stroke={1.5} color={color} aria-hidden="true" />
                                        {name}
                                    </dd>
                                ))}
                            </div>
                        ))}
                    </dl>
                </Section>

                <Section title="Awards">
                    <p className="mb-7 max-w-140 text-pretty text-muted">LKS is Indonesia&rsquo;s skills competition for vocational schools, from regency to province to the national final.</p>
                    <ul className="grid grid-cols-1 gap-x-12 gap-y-8 wide:grid-cols-2">
                        {awards.map((a) => (
                            <li key={a.name + a.year} className="grid grid-cols-[48px_1fr] gap-5 first:col-span-full">
                                <Image src={a.logo} alt="" sizes="48px" className="mt-0.5 size-12 rounded-[10px]" />
                                <div>
                                    <span className="flex gap-1.5 text-md/[26px] font-semibold">
                                        <IconAward
                                            size={20}
                                            stroke={1.75}
                                            color={medals[a.rank] ?? "var(--color-accent)"}
                                            className="mt-[3px] flex-none"
                                            aria-hidden="true"
                                        />
                                        {a.rank}
                                    </span>
                                    <h3 className="font-medium text-pretty">{a.name}, {a.year}</h3>
                                    <p className="text-[15px] text-pretty text-muted">{a.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Section>

                <p className="mt-24 text-md/7 text-muted sm:mt-34">
                    Want to work with me? Send an email to <a href={`mailto:${EMAIL}`} className="font-semibold text-ink transition-colors hover:text-accent">{EMAIL}</a>.
                </p>
            </main>

            <footer>
                <Image className="h-auto min-h-65 w-full object-cover object-[62%_100%] mix-blend-multiply" src={fields} alt="" sizes="100vw" />
            </footer>
        </div>
    );
}
