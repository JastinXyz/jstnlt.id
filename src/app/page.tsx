import ContributionGraph from "@/components/contribution-graph";
import fana from "@/assets/home/fana.webp";
import fields from "@/assets/home/fields.webp";
import hematrumah from "@/assets/home/hematrumah.webp";
import hero from "@/assets/home/hero.webp";
import moreplay from "@/assets/home/moreplay.webp";
import { getContributions, getRepos } from "@/lib/github";
import {
    IconArrowUpRight,
    IconBrandAws,
    IconBrandDiscord,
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
    IconBrandWhatsapp,
    IconBriefcase,
    IconBucket,
    IconBulb,
    IconCode,
    IconDatabase,
    IconDeviceMobile,
    IconFileCv,
    IconGitMerge,
    IconLayout,
    IconMail,
    IconMailbox,
    IconMedal,
    IconMessages,
    IconStack2,
    IconSteeringWheel,
    IconTrophy,
    type Icon,
} from "@tabler/icons-react";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import s from "./home.module.css";

export const revalidate = 3600;

const EMAIL = "me@jstnlt.id";

const links = [
    { icon: IconFileCv, label: "CV", href: "/jastin-linggar-tama-cv.pdf" },
    { icon: IconBrandGithub, label: "GitHub", href: "https://github.com/JastinXyz" },
    { icon: IconBrandLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jastinlinggartama" },
    { icon: IconMail, label: "Email", href: `mailto:${EMAIL}` },
];

type Work = { icon: Icon; name: string; year: string; text: string; tools: string; image: StaticImageData; alt: string; mat: string; href?: string };

/* `mat` is the colour under the screenshot, taken from the hero painting. */
const work: Work[] = [
    {
        icon: IconDeviceMobile,
        name: "moreplay",
        year: "2026",
        text: "Lets an AI assistant use your Android phone. Once it has done a task, you can replay the steps without it.",
        tools: "TypeScript, MCP, adb",
        image: moreplay,
        alt: "moreplay working out 7 times 6 on a phone",
        mat: s.sky,
        href: "https://github.com/JastinXyz/moreplay",
    },
    {
        icon: IconMailbox,
        name: "fana",
        year: "2026",
        text: "Throwaway email for test suites. Your test waits until the mail lands, then reads the login code from the API.",
        tools: "Hono, Next.js, Postgres",
        image: fana,
        alt: "The fana inbox with a verification code",
        mat: s.field,
        href: "https://github.com/JastinXyz/fana",
    },
    {
        icon: IconBulb,
        name: "HematRumah",
        year: "2026",
        text: "Tells you when your home suddenly uses more water or power. My team built it in 13 hours and won HIMTEC 2026. I did the API and the AI features.",
        tools: "Express, MySQL",
        image: hematrumah,
        alt: "HematRumah showing a jump in water use",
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
        name: "discord-bot-landing-page-web",
        text: "Free landing page template for Discord bots",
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

const experience = [
    {
        icon: IconBriefcase,
        name: "Cazh",
        period: "2025 to now",
        text: "Fullstack developer. I started here as an intern in 2024. More than 700 schools use the product.",
        points: [
            "Run the Go service behind the academic system: admissions, attendance, class schedules and quizzes",
            "Worked on the exam side of our AI quiz, including how it detects cheating",
            "Built the system our staff use to move schools off the old platform",
            "Built the backend for transaction rewards and the referral program",
            "Reworked how our push, email and WhatsApp messages go out",
        ],
    },
    {
        icon: IconCode,
        name: "Affandra Solusi Teknologi",
        period: "2022 to now",
        text: "Freelance work with a small team",
        points: [
            "Websites for schools, a clinic and a foundation",
            "An internship tracker where students report every day through a WhatsApp bot",
            "A wedding invitation app, with a backend we later rewrote in Go",
        ],
    },
];

const awards = [
    { icon: IconTrophy, name: "HIMTEC Hackathon", year: "2026", text: "First place" },
    { icon: IconTrophy, name: "LKS SMK Banyumas, IT Software Solution for Business", year: "2025", text: "First place" },
    { icon: IconMedal, name: "LKS SMK National, Web Technologies", year: "2024", text: "Fourth in Indonesia, with a Medallion of Excellence" },
    { icon: IconTrophy, name: "LKS SMK Central Java, Web Technologies", year: "2024", text: "First place, so I went on to the national final" },
    { icon: IconMedal, name: "Code Colab Hackathon", year: "2024", text: "Third place, Telkom University Purwokerto" },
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

function Row({ icon, name, meta, text, children }: { icon: Icon; name: ReactNode; meta: string; text: string; children?: ReactNode }) {
    return (
        <li className={s.row}>
            <Glyph icon={icon} />
            <div>
                <h3>{name}</h3>
                <p>{text}</p>
                {children}
            </div>
            <span className={s.meta}>{meta}</span>
        </li>
    );
}

export default async function Home() {
    const [repos, contributions] = await Promise.all([getRepos(), getContributions()]);
    const stars = new Map(repos.map((r) => [r.fullName, r.stars]));

    return (
        <div className={s.page}>
            <header className={s.hero}>
                <div>
                    <h1>Jastin Linggar Tama</h1>
                    <p className={s.intro}>
                        I&rsquo;m a fullstack developer in Purwokerto, Indonesia. At work I build school and payment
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
                    <h2>Selected work</h2>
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
                                <Image src={w.image} alt={w.alt} sizes="(max-width: 960px) 100vw, 656px" />
                            </div>
                        </article>
                    ))}
                </section>

                <section className={s.split}>
                    <h2>Other projects</h2>
                    <ul>
                        {otherProjects.map((o) => {
                            const live = o.repo && stars.get(o.repo);
                            return (
                                <Row
                                    key={o.name}
                                    icon={o.icon}
                                    name={
                                        <a href={o.href}>
                                            {o.name}
                                            <IconArrowUpRight size={16} stroke={1.5} aria-hidden="true" />
                                        </a>
                                    }
                                    meta={live ? `${live} stars` : o.metric}
                                    text={o.text}
                                />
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

                <section className={s.split}>
                    <h2>Experience</h2>
                    <ul>
                        {experience.map((e) => (
                            <Row key={e.name} icon={e.icon} name={e.name} meta={e.period} text={e.text}>
                                <ul className={s.points}>
                                    {e.points.map((p) => <li key={p}>{p}</li>)}
                                </ul>
                            </Row>
                        ))}
                    </ul>
                </section>

                <section className={s.split}>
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

                <section className={s.split}>
                    <h2>Awards</h2>
                    <ul>
                        {awards.map((a) => (
                            <Row key={a.name} icon={a.icon} name={a.name} meta={a.year} text={a.text} />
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
