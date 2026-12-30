import ContributionGraph from "@/components/contribution-graph";
import affandra from "@/assets/home/affandra.webp";
import cazh from "@/assets/home/cazh.webp";
import fields from "@/assets/home/fields.webp";
import eventCodeColab from "@/assets/home/event-code-colab.webp";
import eventHimtec from "@/assets/home/event-himtec.webp";
import eventLks from "@/assets/home/event-lks.webp";
import hero from "@/assets/home/hero.webp";
import { getContributions, getRepos } from "@/lib/github";
import {
    IconArrowUpRight,
    IconBrandAws,
    IconBrandDocker,
    IconBrandGithub,
    IconBrandGolang,
    IconBrandInertia,
    IconBrandJavascript,
    IconBrandLaravel,
    IconBrandLinkedin,
    IconBrandMongodb,
    IconBrandMysql,
    IconBrandNextjs,
    IconBrandNodejs,
    IconBrandPhp,
    IconBrandReact,
    IconBrandTailwind,
    IconBrandTypescript,
    IconBrandDiscord,
    IconBrandWhatsapp,
    IconBucket,
    IconLayout,
    IconAward,
    IconBulb,
    IconDatabase,
    IconDeviceMobile,
    IconFileCv,
    IconGitMerge,
    IconMail,
    IconMailbox,
    IconMessages,
    IconPlayerPause,
    IconPlayerPlay,
    IconStack2,
    IconSteeringWheel,
    type Icon,
} from "@tabler/icons-react";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { FanaDemo, HematRumahDemo, MoreplayDemo } from "./demos";
import s from "./home.module.css";

export const revalidate = 3600;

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
        mat: s.sky,
        href: "https://github.com/JastinXyz/moreplay",
    },
    {
        icon: IconMailbox,
        name: "fana",
        year: "2026",
        text: "Throwaway email for test suites. Your test waits until the mail lands, then reads the login code from the API.",
        tools: "Hono, Next.js, Postgres",
        demo: FanaDemo,
        mat: s.field,
        href: "https://github.com/JastinXyz/fana",
    },
    {
        icon: IconBulb,
        name: "HematRumah",
        year: "2026",
        text: "Tells you when your home suddenly uses more water or power. My team built it in 13 hours and won HIMTEC 2026. I did the API and the AI features.",
        tools: "Express, MySQL",
        demo: HematRumahDemo,
        mat: s.hill,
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
const tools: { group: string; items: [Icon, string, string][] }[] = [
    {
        group: "Languages",
        items: [
            [IconBrandGolang, "Go", "#007d9c"],
            [IconBrandTypescript, "TypeScript", "#3178c6"],
            [IconBrandPhp, "PHP", "#6a6ea8"],
            [IconBrandJavascript, "JavaScript", "#a07d00"],
        ],
    },
    {
        group: "Backend",
        items: [
            [IconBrandLaravel, "Laravel", "#e0301e"],
            [IconBrandNodejs, "Node.js", "#3c873a"],
        ],
    },
    {
        group: "Frontend",
        items: [
            [IconBrandReact, "React", "#0b84a5"],
            [IconBrandNextjs, "Next.js", "#26282c"],
            [IconBrandTailwind, "Tailwind CSS", "#0c8aa8"],
            [IconBrandInertia, "Inertia.js", "#7a45d6"],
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
        ],
    },
    {
        group: "Infra",
        items: [
            [IconBrandDocker, "Docker", "#1a7fc4"],
            [IconSteeringWheel, "Kubernetes", "#326ce5"],
            [IconBrandAws, "AWS", "#b86a00"],
            [IconGitMerge, "CI/CD", "#26282c"],
        ],
    },
];

const Glyph = ({ icon: I }: { icon: Icon }) => <I size={20} stroke={1.5} aria-hidden="true" />;

export default async function Home() {
    const [repos, contributions] = await Promise.all([getRepos(), getContributions()]);
    const stars = new Map(repos.map((r) => [r.fullName, r.stars]));

    return (
        <div className={s.page}>
            <header className={s.hero}>
                <div>
                    <h1>Jastin Linggar Tama</h1>
                    <p className={s.intro}>
                        I&rsquo;m a product engineer in Purwokerto, Indonesia. At work I build school and payment
                        software in Go, TypeScript and PHP. After hours I make my own tools.
                    </p>
                    <nav className={s.links} aria-label="Profile links">
                        {links.map((l) => (
                            <a key={l.label} href={l.href}>
                                <Glyph icon={l.icon} />
                                {l.label}
                            </a>
                        ))}
                    </nav>
                </div>
                <Image
                    className={s.scene}
                    src={hero}
                    priority
                    sizes="(max-width: 960px) 640px, 608px"
                    alt="Painting of Jastin from behind on a stone wall, looking at rice fields and a volcano"
                />
            </header>

            <main className={s.main}>
                <section>
                    <div className={s.top}>
                        <h2>Selected work</h2>
                        <label className={s.pause} title="Pause animations">
                            <input type="checkbox" data-pause aria-label="Pause animations" />
                            <IconPlayerPause size={18} stroke={1.75} aria-hidden="true" />
                            <IconPlayerPlay size={18} stroke={1.75} aria-hidden="true" />
                        </label>
                    </div>
                    {work.map((w) => (
                        <article key={w.name} className={s.work}>
                            <div className={s.about}>
                                <Glyph icon={w.icon} />
                                <h3>
                                    {w.href ? <a href={w.href}>{w.name}</a> : w.name}
                                    <span className={s.meta}>{w.year}</span>
                                </h3>
                                <p>{w.text}</p>
                                <p className={s.foot}>
                                    {w.tools}
                                    {w.href && <IconArrowUpRight size={20} stroke={1.5} aria-hidden="true" />}
                                </p>
                            </div>
                            <div className={`${s.mat} ${w.mat}`}>
                                <w.demo />
                            </div>
                        </article>
                    ))}
                </section>

                <section>
                    <h2>Other projects</h2>
                    <ul className={s.others}>
                        {otherProjects.map((o) => {
                            const live = o.repo && stars.get(o.repo);
                            return (
                                <li key={o.name}>
                                    <Glyph icon={o.icon} />
                                    <h3>
                                        <a href={o.href}>
                                            {o.name}
                                            <IconArrowUpRight size={18} stroke={1.75} aria-hidden="true" />
                                        </a>
                                    </h3>
                                    <p>{o.text}</p>
                                    <span className={s.meta}>{live ? `${live} stars` : o.metric}</span>
                                </li>
                            );
                        })}
                    </ul>
                </section>

                {contributions && (
                    <section>
                        <h2>
                            {contributions.total.toLocaleString("en-US")} GitHub contributions in the last year
                        </h2>
                        {/* both classes release the calendar's scroll reveal: it is simply there */}
                        <div className="is-in no-rise">
                            <ContributionGraph data={contributions} />
                        </div>
                    </section>
                )}

                <section>
                    <h2>Experience</h2>
                    {/* roughens the edges of the paint behind the marked words */}
                    <svg width="0" height="0" className="absolute" aria-hidden="true">
                        <filter id="brush" x="-10%" y="-30%" width="120%" height="160%">
                            <feTurbulence type="fractalNoise" baseFrequency=".012 .16" numOctaves="2" seed="4" />
                            <feDisplacementMap in="SourceGraphic" scale="11" xChannelSelector="R" yChannelSelector="G" />
                        </filter>
                    </svg>
                    <div className={s.story}>
                        <p>
                            I joined <span><Image src={cazh} alt="" /><mark className={s.sky}>Cazh</mark></span> as an intern in 2024.
                            Today I am a <mark className={s.hill}>product engineer</mark> there. I take features from development
                            and testing through to production, across backend, frontend and mobile. The product is used by{" "}
                            <mark className={s.field}>700+ schools</mark> and <mark className={s.field}>130K+ students</mark>.
                        </p>
                        <p>
                            I helped start the <span><IconBrandGolang color="#007d9c" aria-hidden="true" />Go</span> service behind the{" "}
                            <mark className={s.sky}>academic system</mark>, and now I run it: admissions, attendance, class schedules and
                            quizzes. I worked on how our AI quiz <mark className={s.hill}>catches cheating</mark>, and built the system our
                            staff use to <mark className={s.field}>move schools</mark> off the old platform.
                        </p>
                        <p>
                            Since 2022 I also freelance at <span><Image src={affandra} alt="" /><mark className={s.hill}>Affandra</mark></span>{" "}
                            with a small team. Around <mark className={s.field}>500 students</mark> use our internship tracker every semester,
                            and report every day through a <span><IconBrandWhatsapp color="#1f9d55" aria-hidden="true" /><mark className={s.sky}>WhatsApp bot</mark></span>.
                            We also make websites for schools, a clinic and a foundation.
                        </p>
                    </div>
                </section>

                <section>
                    <h2>Tools</h2>
                    <dl className={s.tools}>
                        {tools.map((g) => (
                            <div key={g.group}>
                                <dt>{g.group}</dt>
                                {g.items.map(([Logo, name, color]) => (
                                    <dd key={name}>
                                        <Logo size={24} stroke={1.5} color={color} aria-hidden="true" />
                                        {name}
                                    </dd>
                                ))}
                            </div>
                        ))}
                    </dl>
                </section>

                <section>
                    <h2>Awards</h2>
                    <p className={s.lks}>LKS is Indonesia&rsquo;s skills competition for vocational schools, from regency to province to the national final.</p>
                    <ul className={s.awards}>
                        {awards.map((a) => (
                            <li key={a.name + a.year}>
                                <Image src={a.logo} alt="" sizes="48px" />
                                <div>
                                    <span className={s.rank}>
                                        <IconAward size={20} stroke={1.75} color={medals[a.rank] ?? "var(--color-accent)"} aria-hidden="true" />
                                        {a.rank}
                                    </span>
                                    <h3>{a.name}, {a.year}</h3>
                                    <p>{a.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <p className={s.end}>
                    Want to work with me? Send an email to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
            </main>

            <footer>
                <Image className={s.fields} src={fields} alt="" sizes="100vw" />
            </footer>
        </div>
    );
}
