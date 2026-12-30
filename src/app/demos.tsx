import {
    IconArrowLeft,
    IconArrowRight,
    IconBackspace,
    IconBolt,
    IconCheck,
    IconChecks,
    IconChevronDown,
    IconCopy,
    IconDroplet,
    IconInbox,
    IconPercentage,
    IconQrcode,
    IconRefresh,
    IconShieldQuestion,
    IconSparkles,
    IconTransform,
    IconTrash,
} from "@tabler/icons-react";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { PixelInsideClip } from "./clip";
import d from "./demos.module.css";

/* The faces the three products really use. Only the demos wear them. */
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], preload: false, variable: "--mono" });

/* Redrawn from the real screens, on an 800px wide canvas that scales with the page.
   A `frame` is one state of a screen; the last one is what stays when motion is off. */
function Demo({ label, className, children }: { label: string; className: string; children: ReactNode }) {
    return (
        <div className={`${d.demo} ${jakarta.className} ${mono.variable}`} role="img" aria-label={label}>
            <div className={`${d.screen} ${className}`}>{children}</div>
        </div>
    );
}

const PROMPT = "Use moreplay to work out 7 times 6 and save the steps";

function Head({ dir = "/private/tmp/moreplay-demo" }: { dir?: string }) {
    return (
        <div className={d.head}>
            <svg viewBox="0 0 18 11" shapeRendering="crispEdges">
                <path fill="#d97757" d="M2 0h14v4h2v2h-2v3H2V6H0V4h2zM2 9h1v2H2zM4 9h1v2H4zM13 9h1v2h-1zM15 9h1v2h-1z" />
                <path fill="#1b1e26" d="M4 2h1v2H4zM13 2h1v2h-1z" />
            </svg>
            <p>
                <b>Claude Code</b> v2.1.312
                <br />
                Opus 5.5 · Claude Max
                <br />
                {dir}
            </p>
        </div>
    );
}

function Turn({ className, head = true, busy, children }: { className: string; head?: boolean; busy: string; children?: ReactNode }) {
    return (
        <div className={`${d.turn} ${className}`}>
            {head && <Head />}
            {head && <p className={d.prompt}>{PROMPT}</p>}
            {children}
            <p className={d.busy}>
                <i>✻</i> {busy.startsWith("Baked") ? busy : <><em>Roosting…</em> ({busy})</>}
            </p>
            <p className={d.input}>
                <span className={d.caret} />
            </p>
        </div>
    );
}

const more = <span>(ctrl+o to expand)</span>;
const called = <p className={d.called}>Called moreplay 3 times {more}</p>;
const found = <p className={d.say}>Result shows &quot;= 42&quot;. Adding a check step so replays verify it, then saving.</p>;

const KEYS: ReactNode[] = [
    "C", <IconBackspace key="b" />, <IconPercentage key="p" />, "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "−",
    "1", "2", "3", "+",
    <IconTransform key="t" />, "0", ",", "=",
];
const TAPS = ["7", "×", "6", "="];

export function MoreplayDemo() {
    return (
        <Demo className={d.moreplay} label="Claude Code is asked to work out 7 times 6. It opens the calculator on an Android phone, taps the keys itself, reads 42 and saves the steps">
            <div className={d.terminal}>
                <div className={`${d.turn} ${d.m0}`}>
                    <Head />
                    <p className={d.input}>
                        <span className={d.typed}>{PROMPT}</span>
                    </p>
                </div>
                <Turn className={d.m1} busy="2s · ↓ 12 tokens" />
                <Turn className={d.m2} busy="4s · ↓ 120 tokens">
                    <p className={d.calling}>Calling moreplay… {more}</p>
                </Turn>
                <Turn className={d.m3} busy="10s · ↓ 462 tokens">
                    <p className={d.calling}>Calling moreplay 3 times… {more}</p>
                </Turn>
                <Turn className={d.m4} busy="16s · ↓ 598 tokens">
                    {called}
                    {found}
                </Turn>
                <Turn className={d.m5} head={false} busy="Baked for 23s">
                    <p className={d.prompt}>{PROMPT}</p>
                    {called}
                    {found}
                    {called}
                    <p className={d.say}>
                        I opened the calculator, worked out 7 × 6, and got 42. The steps are saved as the <u>calculator</u> flow.
                    </p>
                </Turn>
            </div>
            <div className={d.phone}>
                <i className={d.camera} />
                <div className={d.app}>
                    <div className={d.display}>
                        <p className={d.d0}>0</p>
                        <p className={d.d1}>7</p>
                        <p className={d.d2}>7×</p>
                        <p className={d.d3}>
                            7×6
                            <small>= 42</small>
                        </p>
                        <p className={d.d4}>
                            <small>7×6</small>= 42
                        </p>
                    </div>
                    <div className={d.keys}>
                        {KEYS.map((k, i) => {
                            const tap = typeof k === "string" ? TAPS.indexOf(k) : -1;
                            return (
                                <span key={i}>
                                    {tap >= 0 && <i className={d[`tap${tap}`]} />}
                                    {k}
                                </span>
                            );
                        })}
                    </div>
                </div>
                <i className={d.bar} />
            </div>
        </Demo>
    );
}

export function FanaDemo() {
    return (
        <Demo className={d.fana} label="A command waits on an empty fana inbox. An email with a verification code arrives and the command prints the code, 483920">
            <div className={d.page}>
                <div className={`${d.card} ${d.address}`}>
                    <p>
                        <b>YOUR TEMPORARY ADDRESS</b>
                        <span>
                            <i /> Live
                        </span>
                    </p>
                    <p className={d.field}>
                        otter-9k7hm
                        <span>
                            <i>@</i>tmp.sinikoding.dev <IconChevronDown />
                        </span>
                    </p>
                    <div>
                        <span className={d.copy}>
                            <IconCopy /> Copy
                        </span>
                        <span>
                            <IconSparkles /> New
                        </span>
                        <span>
                            <IconRefresh />
                        </span>
                        <span>
                            <IconQrcode />
                        </span>
                    </div>
                </div>
                <div className={d.states}>
                    <div className={d.f0}>
                        <p className={d.bar2}>
                            <b>Inbox</b>
                        </p>
                        <div className={`${d.card} ${d.empty}`}>
                            <IconInbox stroke={1.5} />
                            <b>No emails yet</b>
                        </div>
                    </div>
                    <div className={d.f1}>
                        <p className={d.bar2}>
                            <b>Inbox</b> <em>1 new</em>
                            <span>
                                <IconChecks /> Mark read
                            </span>
                            <span>
                                <IconTrash /> Clear
                            </span>
                        </p>
                        <div className={`${d.card} ${d.row}`}>
                            <i />
                            <p>
                                <b>Acme</b>
                                Your Acme verification code <IconShieldQuestion />
                            </p>
                            <small>just now</small>
                        </div>
                    </div>
                    <div className={`${d.card} ${d.message} ${d.f2}`}>
                        <p className={d.back}>
                            <IconArrowLeft /> Inbox
                        </p>
                        <h4>Your Acme verification code</h4>
                        <p className={d.from}>
                            <em>
                                <IconShieldQuestion /> Unverified
                            </em>
                            Acme · no-reply@acme.test
                        </p>
                        <p className={d.code}>
                            Code <b>483920</b>
                            <span>
                                <IconCopy />
                            </span>
                        </p>
                        <p className={d.body}>
                            Your verification code is:
                            <b>483920</b>
                        </p>
                    </div>
                </div>
            </div>
            <div className={d.window}>
                <p className={d.lights}>
                    <i />
                    <i />
                    <i />
                </p>
                <pre>
                    <i>$</i> {"curl -s $FANA/v1/inboxes/$ADDR/wait \\\n    | jq -r .message.extracted.codes[0]\n"}
                    <span className={d.waiting}>
                        <span className={d.caret} />
                    </span>
                    <span className={d.printed}>
                        <b>483920</b>
                        {"\n"}
                        <i>$</i> <span className={d.caret} />
                    </span>
                </pre>
            </div>
        </Demo>
    );
}

const latest = (
    <div className={d.panel}>
        <h4>Catatan terakhir</h4>
        <p className={d.record}>
            <IconBolt /> Tagihan listrik
            <b>
                Rp521.000
                <small>Nov</small>
            </b>
        </p>
    </div>
);

export function HematRumahDemo() {
    return (
        <Demo className={d.hemat} label="HematRumah shows steady weekly water use and no warnings. Then the week jumps to 6.2 cubic metres, and it warns of a possible leak">
            <div className={`${d.panel} ${d.usage}`}>
                <h4>Pemakaian air per minggu</h4>
                <p>Dari angka meteran PDAM yang kamu catat.</p>
                <div className={d.toggle}>
                    <span>
                        <IconBolt /> Listrik
                    </span>
                    <span>
                        <IconDroplet /> Air
                    </span>
                </div>
                <svg viewBox="0 0 490 300">
                    <defs>
                        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
                            <stop stopColor="#2478b5" stopOpacity="0.12" />
                            <stop offset="1" stopColor="#2478b5" stopOpacity="0.01" />
                        </linearGradient>
                        <clipPath id="weeks">
                            <rect className={d.weeks} width="470" height="300" />
                        </clipPath>
                    </defs>
                    {[8, 6, 4, 2].map((m, i) => (
                        <g key={m}>
                            <path stroke="#edf0f6" d={`M58 ${22 + i * 66}H462`} />
                            <text x="50" y={26 + i * 66} textAnchor="end">{m} m³</text>
                        </g>
                    ))}
                    <path stroke="#9aa6bd" strokeDasharray="4 4" d="M58 154H462" />
                    <text x="458" y="170" textAnchor="end">rata-rata 4 m³</text>
                    <g clipPath="url(#weeks)">
                        <path fill="url(#water)" d="M58 151C87 151 87 157 116 157S144 147 173 147S202 154 231 154S260 161 289 161S317 151 346 151S375 154 404 154C424 154 442 118 462 81V300H58Z" />
                        <path fill="none" stroke="#2478b5" strokeWidth="2.25" d="M58 151C87 151 87 157 116 157S144 147 173 147S202 154 231 154S260 161 289 161S317 151 346 151S375 154 404 154C424 154 442 118 462 81" />
                    </g>
                    <g className={d.peak}>
                        <circle cx="462" cy="81" r="5" fill="#c2410c" />
                        <text className={d.top} x="474" y="66" textAnchor="end">6,2 m³</text>
                    </g>
                </svg>
            </div>
            <div className={d.side}>
                <div className={d.h0}>
                    <div className={d.panel}>
                        <h4>Perlu dicek</h4>
                        <p className={d.fine}>
                            <span>
                                <IconCheck />
                            </span>
                            Tidak ada lonjakan. Pemakaian masih wajar.
                        </p>
                    </div>
                    {latest}
                </div>
                <div className={d.h1}>
                    <div className={d.panel}>
                        <h4>Perlu dicek</h4>
                        <h5>Air minggu ini naik 1,6×</h5>
                        <p className={d.compare}>
                            Minggu ini
                            <span>
                                <i />
                            </span>
                            <b>6,2 m³</b>
                        </p>
                        <p className={d.compare}>
                            Biasanya
                            <span>
                                <i />
                            </span>
                            <b>4 m³</b>
                        </p>
                        <p className={d.waste}>
                            Kira-kira <b>Rp15.610</b> terbuang. Bisa jadi ada kebocoran.
                        </p>
                        <p className={d.check}>
                            Cek penyebabnya <IconArrowRight />
                        </p>
                    </div>
                    {latest}
                </div>
            </div>
        </Demo>
    );
}

const LAVA = "make a pixel-inside video about stepping in lava";

function LavaTurn({ className, children }: { className: string; children?: ReactNode }) {
    return (
        <div className={`${d.turn} ${className}`}>
            <Head dir="~/videos" />
            <p className={d.prompt}>{LAVA}</p>
            {children}
            <p className={d.busy}>
                <i>✻</i> <em>Roosting…</em>
            </p>
            <p className={d.input}>
                <span className={d.caret} />
            </p>
        </div>
    );
}

const skill = (
    <p className={d.say}>
        <b>Skill</b>(pixel-inside)
        <br />
        <span>⎿ Successfully loaded skill</span>
    </p>
);

export function PixelInsideDemo() {
    return (
        <Demo
            className={`${d.moreplay} ${d.inside}`}
            label="Claude Code is asked for a pixel-inside video about stepping in lava. It loads the skill, renders, and the video appears: a boot steps into lava, beside the lava eating through the layers of the boot"
        >
            <div className={`${d.turn} ${d.m0}`}>
                <Head dir="~/videos" />
                <p className={d.input}>
                    <span className={d.typed}>{LAVA}</span>
                </p>
            </div>
            <LavaTurn className={d.m1} />
            <LavaTurn className={d.m2}>{skill}</LavaTurn>
            <LavaTurn className={d.m3}>
                {skill}
                <p className={d.calling}>
                    <b>Bash</b>(node video.mjs video lava.mp4)
                    <br />
                    <span>⎿ Running…</span>
                </p>
            </LavaTurn>
            <div className={d.result}>
                <p className={d.ask}>{LAVA}</p>
                <PixelInsideClip />
            </div>
        </Demo>
    );
}
