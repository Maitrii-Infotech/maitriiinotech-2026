// Seeds 6 long-form, original blog posts with brand-themed cover images.
// Covers are generated locally (no stock photos) — a navy gradient canvas
// (brand --gradient-navy) with a hand-drawn coral icon per topic, rendered
// to SVG, rasterized to PNG via sharp, and uploaded straight to MongoDB
// GridFS (bucket "blogCovers", served via /api/blog/covers/[id]) — never
// written to public/, so there's nothing that depends on a git push to
// reach production. Content is grounded in this project's own real,
// verifiable work (FundFlick multi-tenancy, the HRMS's AWS Rekognition
// attendance, the Razorpay integrations already listed in portfolio.ts,
// the live /do-i-need-ai page) — no invented clients/numbers.
// Run: node --env-file=.env.local scripts/seed-it-blog-posts.mjs
import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";
import sharp from "sharp";

function uploadToGridFs(bucket, filename, buffer, contentType) {
  return new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(filename, { metadata: { contentType } });
    uploadStream.on("finish", () => resolve(uploadStream.id));
    uploadStream.on("error", reject);
    uploadStream.end(buffer);
  });
}

const NAVY = "#0B1428";
const NAVY_DEEP = "#182543";
const RED = "#E63746";
const RED_DARK = "#CC1928";

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

/** Raw "&" (e.g. "AI & Machine Learning") is invalid inside SVG/XML text
 * content — it has to be escaped or the whole document fails to parse. */
function escapeXml(input) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Wraps a per-topic icon (centered around 900,315, ~260px footprint) into
 * the full 1200x630 navy-gradient cover with eyebrow + category label. */
function buildCoverSvg({ eyebrow, category, iconSvg }) {
  const safeEyebrow = escapeXml(eyebrow);
  const safeCategory = escapeXml(category);
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NAVY_DEEP}"/>
    </linearGradient>
    <linearGradient id="coral" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${RED}"/>
      <stop offset="100%" stop-color="${RED_DARK}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1180" cy="20" r="360" fill="${RED}" opacity="0.05"/>
  <circle cx="20" cy="610" r="240" fill="${RED}" opacity="0.05"/>
  ${iconSvg}
  <text x="80" y="500" font-family="Consolas, monospace" font-size="20" letter-spacing="3" fill="${RED}" opacity="0.9">${safeEyebrow}</text>
  <rect x="80" y="518" width="64" height="3" fill="url(#coral)"/>
  <text x="80" y="560" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="34" fill="#ffffff">${safeCategory}</text>
  <text x="80" y="70" font-family="Consolas, monospace" font-size="18" letter-spacing="2" fill="#ffffff" opacity="0.45">MAITRII INFOTECH</text>
</svg>`;
}

// --- six hand-drawn topic icons, centered near (900, 300), coral on navy ---

const ICON_SHIELD_LOCK = `
  <path d="M900 120 L1020 165 V300 C1020 380 965 430 900 460 C835 430 780 380 780 300 V165 Z"
        fill="none" stroke="url(#coral)" stroke-width="6"/>
  <circle cx="900" cy="270" r="26" fill="none" stroke="${RED}" stroke-width="6"/>
  <rect x="888" y="290" width="24" height="34" rx="4" fill="${RED}"/>
  <circle cx="820" cy="200" r="4" fill="#ffffff" opacity="0.5"/>
  <circle cx="980" cy="220" r="4" fill="#ffffff" opacity="0.5"/>
  <circle cx="960" cy="380" r="4" fill="#ffffff" opacity="0.5"/>`;

const ICON_LAYERS = `
  <rect x="790" y="360" width="220" height="60" rx="14" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.35"/>
  <rect x="810" y="290" width="220" height="60" rx="14" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.6"/>
  <rect x="830" y="220" width="220" height="60" rx="14" fill="url(#coral)"/>
  <line x1="940" y1="220" x2="940" y2="140" stroke="${RED}" stroke-width="4"/>
  <circle cx="940" cy="130" r="10" fill="${RED}"/>`;

const ICON_NETWORK = `
  <line x1="900" y1="260" x2="800" y2="180" stroke="#ffffff" stroke-width="3" opacity="0.4"/>
  <line x1="900" y1="260" x2="1010" y2="190" stroke="#ffffff" stroke-width="3" opacity="0.4"/>
  <line x1="900" y1="260" x2="830" y2="370" stroke="#ffffff" stroke-width="3" opacity="0.4"/>
  <line x1="900" y1="260" x2="1000" y2="360" stroke="#ffffff" stroke-width="3" opacity="0.4"/>
  <circle cx="800" cy="180" r="10" fill="#ffffff" opacity="0.7"/>
  <circle cx="1010" cy="190" r="10" fill="#ffffff" opacity="0.7"/>
  <circle cx="830" cy="370" r="10" fill="#ffffff" opacity="0.7"/>
  <circle cx="1000" cy="360" r="10" fill="#ffffff" opacity="0.7"/>
  <circle cx="900" cy="260" r="30" fill="url(#coral)"/>`;

const ICON_STEPS = `
  <rect x="790" y="380" width="60" height="50" fill="#ffffff" opacity="0.3"/>
  <rect x="860" y="330" width="60" height="100" fill="#ffffff" opacity="0.45"/>
  <rect x="930" y="270" width="60" height="160" fill="#ffffff" opacity="0.65"/>
  <rect x="1000" y="200" width="60" height="230" fill="url(#coral)"/>
  <path d="M790 200 L1030 200" stroke="${RED}" stroke-width="3" stroke-dasharray="6 8" opacity="0.6"/>
  <circle cx="1030" cy="200" r="9" fill="${RED}"/>`;

const ICON_HANDSHAKE = `
  <rect x="800" y="240" width="140" height="90" rx="14" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.5"/>
  <rect x="960" y="240" width="140" height="90" rx="14" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.5"/>
  <circle cx="825" cy="265" r="6" fill="${RED}"/>
  <path d="M940 285 L960 285" stroke="url(#coral)" stroke-width="6"/>
  <path d="M925 265 L960 285 L925 305" fill="none" stroke="url(#coral)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M870 400 L895 425 L945 375" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;

const ICON_FACE_SCAN = `
  <path d="M790 200 V160 H830" fill="none" stroke="url(#coral)" stroke-width="6"/>
  <path d="M1010 200 V160 H970" fill="none" stroke="url(#coral)" stroke-width="6"/>
  <path d="M790 400 V440 H830" fill="none" stroke="url(#coral)" stroke-width="6"/>
  <path d="M1010 400 V440 H970" fill="none" stroke="url(#coral)" stroke-width="6"/>
  <ellipse cx="900" cy="300" rx="70" ry="90" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.55"/>
  <circle cx="875" cy="280" r="5" fill="#ffffff" opacity="0.7"/>
  <circle cx="925" cy="280" r="5" fill="#ffffff" opacity="0.7"/>
  <path d="M875 330 Q900 345 925 330" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.7"/>`;

const POSTS = [
  {
    title: "API Security Checklist: 10 Things We Verify Before Every Production Launch",
    excerpt:
      "The 10-point API security pass every project runs through before go-live — auth, rate limiting, input validation, and the mistakes that actually show up in code review.",
    category: "Engineering",
    tags: ["api security", "backend engineering", "production checklist"],
    keywords: [
      "api security checklist",
      "how to secure a rest api",
      "production readiness checklist",
      "backend security best practices",
    ],
    eyebrow: "ENGINEERING · SECURITY",
    icon: ICON_SHIELD_LOCK,
    authorName: "Vishvajeet Shukla",
    authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
    authorDesignation: "AI & Automation Architect",
    authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
    content: `
      <p>Every API we ship — whether it's a client's or one of our own products — goes through the same pass before it's allowed near production traffic. None of this is exotic. Almost every real incident we've seen traces back to one of these ten being skipped under deadline pressure, not to some novel attack.</p>

      <h2>1. Authentication is never optional, even internally</h2>
      <p>"It's an internal service" is how half of these gaps get introduced. Every route gets an explicit auth check — no route is assumed safe because of where it's deployed.</p>

      <h2>2. Authorization is checked per-resource, not just per-route</h2>
      <p>A valid, logged-in user hitting <code>/orders/482</code> still needs to be checked against <em>owning</em> order 482. Route-level auth without object-level authorization is the single most common gap we find in review — it's an easy pass on a login screen and a quiet data leak everywhere else.</p>

      <h2>3. Rate limiting on every public-facing route</h2>
      <p>Not just the login endpoint. Search, export, and "resend OTP" endpoints get hit by scrapers and credential-stuffing tools just as often, and they're usually the ones someone forgot to throttle.</p>

      <h2>4. Input validation at the boundary, not deep in business logic</h2>
      <p>Validate shape, type, and length the moment a request enters the system — before it reaches a database query or gets forwarded to another service. Validating "eventually, somewhere downstream" means every code path between the boundary and that check is a potential hole.</p>

      <h2>5. Parameterized queries, always</h2>
      <p>String-concatenated SQL still shows up in review, usually in a "quick admin script" that was never meant to touch production and then did anyway.</p>

      <h2>6. Secrets never live in the repo</h2>
      <p>Environment variables, a secrets manager, or a vault — never a committed <code>.env</code>, never a hardcoded key "just for now." A key that's ever touched git history has to be rotated, not just deleted.</p>

      <h2>7. CORS is an allowlist, not a wildcard</h2>
      <p><code>Access-Control-Allow-Origin: *</code> on anything that reads authenticated data is a standing invitation. Every API gets an explicit origin allowlist.</p>

      <h2>8. Errors don't leak stack traces to the client</h2>
      <p>A stack trace in a production error response hands an attacker your framework version, file paths, and sometimes a query string. Log the detail server-side; return a generic message to the client.</p>

      <h2>9. File uploads are validated by content, not by extension</h2>
      <p>Renaming a script to <code>.jpg</code> defeats an extension check trivially. We validate actual file signatures/MIME type and cap size before anything touches storage.</p>

      <h2>10. Dependencies get an audit pass before launch, not just at project start</h2>
      <p>A clean <code>npm audit</code> on day one doesn't mean much six months later. This is the last checklist item precisely because it's the easiest one to forget once a project is "done."</p>

      <blockquote>None of these ten are hard. The failure mode is always the same — one of them gets skipped once, under a deadline, and it's the one that mattered.</blockquote>
      <p>If you're evaluating a vendor or an internal team's API work, ask to see this list applied to a real endpoint, not just described in the abstract. The gap between "we know API security" and "we can show you exactly where we checked it" is usually where the real risk lives.</p>
    `.trim(),
  },
  {
    title: "Multi-Tenant SaaS Architecture: How We Design Data Isolation That Scales",
    excerpt:
      "The tenant-isolation decisions that shaped FundFlick's architecture — row-level scoping, the tradeoffs against schema-per-tenant, and where we drew the line on shared infrastructure.",
    category: "Engineering",
    tags: ["multi-tenant architecture", "saas", "database design"],
    keywords: [
      "multi-tenant saas architecture",
      "tenant data isolation",
      "row-level security multi-tenancy",
      "saas database design",
    ],
    eyebrow: "ENGINEERING · ARCHITECTURE",
    icon: ICON_LAYERS,
    authorName: "Vishvajeet Shukla",
    authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
    authorDesignation: "AI & Automation Architect",
    authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
    content: `
      <p>FundFlick, our own lending operations SaaS, runs loan origination, collections, HRMS, and reporting for multiple lending businesses on one PostgreSQL-backed codebase. The architecture decision that shapes everything else in that product is a simple question: how does tenant A's data guarantee it never touches tenant B's?</p>

      <h2>The three real options</h2>
      <p>There are three standard approaches to multi-tenant data isolation, and each one trades operational complexity against isolation strength:</p>
      <ul>
        <li><strong>Database-per-tenant</strong> — strongest isolation, but the operational overhead (migrations × N databases, connection pooling at scale) grows linearly with your customer count.</li>
        <li><strong>Schema-per-tenant</strong> — a middle ground: one database, one Postgres schema per tenant. Better isolation than row-level, but migrations still have to run per-schema, and connection/schema-switching logic adds real complexity.</li>
        <li><strong>Row-level isolation</strong> — one schema, every tenant-scoped table carries a <code>tenant_id</code>, and every query is scoped to it. Migrations run once. The tradeoff is that isolation now depends entirely on discipline: every single query has to be scoped, with no exceptions.</li>
      </ul>

      <h2>Why we chose row-level for FundFlick</h2>
      <p>At the scale a lending operations SaaS actually runs at — dozens to low hundreds of tenant businesses, not thousands of consumer accounts — the operational cost of database-per-tenant or schema-per-tenant wasn't worth what it bought us. Row-level isolation, done correctly, gives strong-enough isolation with a single set of migrations and a single connection pool to reason about.</p>
      <p>"Done correctly" is doing a lot of work in that sentence, so here's what it actually means in practice:</p>

      <h2>Making row-level isolation actually safe</h2>
      <ul>
        <li><strong>No raw queries bypass the scoping layer.</strong> Every data-access path goes through a query layer that injects the tenant filter — there's no code path where a developer can "forget" to scope a query, because the unscoped version simply isn't available to call.</li>
        <li><strong>Postgres Row-Level Security as the backstop, not the primary control.</strong> Application-layer scoping is the main defense (it's where the business logic already lives), but RLS policies at the database layer mean that even a bug in the application layer can't leak cross-tenant rows — the database itself refuses.</li>
        <li><strong>Every background job and report query gets the same scrutiny as a request handler.</strong> Cron jobs and batch reports are exactly where scoping bugs hide, because they don't go through the same request-level review a new endpoint gets.</li>
      </ul>

      <h2>The result</h2>
      <p>FundFlick runs loan origination, collection, bookkeeping, HRMS, task management, and reporting for multiple tenant businesses on this single-schema, row-level-plus-RLS design — one migration path, one connection pool, and isolation enforced at two independent layers instead of one.</p>
      <blockquote>Multi-tenancy isn't a database schema decision made once at project start. It's a discipline every query has to pass for the life of the product.</blockquote>
      <p>If you're scoping a new SaaS product and trying to decide between these three models, the honest framework is: pick based on your actual expected tenant count and team size, not on which one sounds more "enterprise." Row-level with RLS as a backstop has served us well at the scale FundFlick actually operates at.</p>
    `.trim(),
  },
  {
    title: "AI Isn't Magic: A Practical Framework for Deciding What to Automate",
    excerpt:
      "Not every repetitive task is worth an AI pipeline, and not every AI pipeline is worth the maintenance it demands. A framework for telling the two apart before you commit engineering time.",
    category: "AI & Machine Learning",
    tags: ["ai strategy", "business automation", "when to use ai"],
    keywords: [
      "should i use ai for my business",
      "when to automate a business process",
      "ai automation framework",
      "is ai right for my company",
    ],
    eyebrow: "AI & ML · STRATEGY",
    icon: ICON_NETWORK,
    authorName: "Vishvajeet Shukla",
    authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
    authorDesignation: "AI & Automation Architect",
    authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
    content: `
      <p>We get some version of "should we add AI to this?" on nearly every new engagement now. It's the right question to ask — and most of the time, it gets answered by vibes instead of a framework. We built an entire page around this exact question (<a href="/do-i-need-ai">/do-i-need-ai</a>), and this post is the reasoning behind it.</p>

      <h2>Start with the failure mode, not the technology</h2>
      <p>The wrong starting question is "can AI do this?" — the answer to that is almost always yes, for almost anything. The right starting question is: what happens when it's wrong? A task where a wrong answer is mildly annoying and instantly correctable is a good AI candidate. A task where a wrong answer is silent, costly, and hard to catch is not — no matter how good the model.</p>

      <h2>Three questions before writing a line of ML code</h2>
      <ol>
        <li><strong>Is this task repetitive at real volume?</strong> If a human does it twenty times a week, that's not enough volume to justify a real pipeline — a checklist or a simple rule-based tool will beat AI on cost and reliability. The volume has to be high enough that the maintenance cost of an AI system is smaller than the cost of the manual work it replaces.</li>
        <li><strong>Does the task have a "good enough" answer, not just a "correct" one?</strong> Classification, summarization, and drafting all tolerate a range of acceptable outputs. Exact computation — payroll math, tax calculation, financial reconciliation — doesn't, and shouldn't be handed to a model no matter how tempting the demo looks.</li>
        <li><strong>Is there a fallback when the model is uncertain?</strong> Every AI system we've shipped that actually held up in production has an explicit low-confidence path — escalate to a human, ask a clarifying question, or refuse to answer rather than guess. Systems without that path degrade silently, and silent degradation is how trust in an AI feature gets destroyed in one bad week.</li>
      </ol>

      <h2>What "not worth automating" actually looks like</h2>
      <p>Some of the most useful conversations we have with prospective clients end in "you don't need this yet." A one-off internal report that runs monthly doesn't need a fine-tuned pipeline. A support inbox getting a handful of genuinely varied questions a day doesn't need RAG — it needs a well-written FAQ and a real human, because the volume doesn't clear the bar where automation maintenance pays for itself.</p>
      <p>AI earns its maintenance cost when three things line up: real volume, a task that tolerates "good enough," and a safe fallback for the cases it gets wrong. When those three don't line up, the honest answer is a simpler tool — or no tool at all.</p>

      <blockquote>The interesting question was never "can we build this with AI." It's always "should this specific task be automated at all, and if so, with what."</blockquote>
      <p>That's the exact framework behind our own <a href="/do-i-need-ai">Do I Need AI</a> assessment — worth five minutes before committing engineering time either direction.</p>
    `.trim(),
  },
  {
    title: "From Idea to MVP: What Actually Happens in the First 30 Days of a Software Project",
    excerpt:
      "A day-by-day look at how the first month of a new software engagement actually runs — discovery, scoping, the first deployable slice, and the decisions that determine whether the rest of the build goes smoothly.",
    category: "Business",
    tags: ["mvp development", "software project process", "startup engineering"],
    keywords: [
      "mvp development timeline",
      "software project first 30 days",
      "how to build an mvp",
      "software development process for startups",
    ],
    eyebrow: "BUSINESS · PROCESS",
    icon: ICON_STEPS,
    authorName: "Vishvajeet Shukla",
    authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
    authorDesignation: "AI & Automation Architect",
    authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
    content: `
      <p>Founders asking "how long until we have something real" almost always mean something more specific: what happens between signing on and seeing a working product. Here's what the first 30 days actually look like on our engagements — not a sales-page timeline, the real one.</p>

      <h2>Week 1 — Discovery, not design</h2>
      <p>The first week isn't spent in Figma. It's spent understanding the actual business process the software has to replace or support — who touches the workflow today, where the current bottleneck actually is (not where it's assumed to be), and what "done" looks like for a first usable version. Most scope creep later in a project traces back to skipping this step and jumping straight to screens.</p>

      <h2>Week 2 — Scoping the MVP down, not up</h2>
      <p>Every founder's first feature list is a v2 list wearing a v1 costume. Week two is spent cutting it down to the smallest slice that lets real users do the core task end to end — not the smallest slice that looks impressive in a demo. Those two are usually different, and the difference matters: an MVP that handles the core workflow for five real users teaches you more than a polished demo that handles zero.</p>

      <h2>Week 3 — First deployable slice</h2>
      <p>By the end of week three, there's a real, deployed (even if unstyled) version of the core workflow — not mockups, not a prototype that lives only on someone's laptop. Getting something deployable this early forces architecture decisions to happen when they're cheap to change, instead of three months in when they're not.</p>

      <h2>Week 4 — First real feedback loop</h2>
      <p>The fourth week is where the MVP goes in front of actual intended users, not just the founding team. This is usually where the most valuable scope changes happen — not because the original plan was wrong, but because watching a real person hit a real workflow surfaces friction that no amount of internal review catches.</p>

      <h2>What determines whether the rest of the build goes smoothly</h2>
      <p>Almost every project that runs into trouble later traces back to one of two things skipped in this first month: scope that wasn't actually cut down in week two, or a "first deployable slice" that was really just a polished-looking mockup with no real data flowing through it. Both feel like they save time upfront. Both cost far more later.</p>

      <blockquote>The first 30 days aren't about how much gets built. They're about proving the smallest real version of the idea actually works before committing months to the rest of it.</blockquote>
      <p>If a vendor's first-month plan is entirely design files with no deployed, working slice by week three or four, that's worth asking about directly — it's usually the clearest early signal of how the rest of the timeline will go.</p>
    `.trim(),
  },
  {
    title: "Why Payment Gateway Integration Fails (and How to Get It Right the First Time)",
    excerpt:
      "Payment integration bugs don't show up in the happy path — they show up in webhook retries, partial failures, and edge cases most teams don't test for. Lessons from wiring Razorpay across several production products.",
    category: "Fintech & Payments",
    tags: ["payment gateway integration", "razorpay", "fintech engineering"],
    keywords: [
      "payment gateway integration guide",
      "razorpay integration best practices",
      "why payment integration fails",
      "webhook idempotency payments",
    ],
    eyebrow: "FINTECH · PAYMENTS ENG",
    icon: ICON_HANDSHAKE,
    authorName: "Vishvajeet Shukla",
    authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
    authorDesignation: "AI & Automation Architect",
    authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
    content: `
      <p>We've wired Razorpay into several production products now — a personal-legacy SaaS, a floral subscription platform with recurring billing, and internal tooling. The integration bugs that actually cause production incidents are almost never in the "customer pays, everything succeeds" path. They're in the parts most teams don't think to test.</p>

      <h2>The webhook arrives more than once — plan for it</h2>
      <p>Payment gateways retry webhook delivery on any non-2xx response, network blip, or timeout on your end. If your webhook handler isn't idempotent — if processing the same event twice can double-credit an order or send a duplicate confirmation — you will eventually see it happen in production, usually during a traffic spike when your server is slowest to respond and retries pile up. Every webhook handler needs to check "have I already processed this event ID" before doing anything else.</p>

      <h2>The client-side "success" and the server-side "success" are different events</h2>
      <p>A payment succeeding in the browser (the checkout modal closing, the redirect firing) is not the same as your server confirming it via the gateway's webhook or a verified callback. Treating the client-side success as authoritative is how orders get marked "paid" when the payment actually failed server-side verification, or never fully settled. The webhook — verified with the gateway's signature — is the only source of truth.</p>

      <h2>Partial and delayed states need real handling, not just "pending"</h2>
      <p>Real payment flows include states beyond success/failure: authorized-but-not-captured, refund-in-progress, disputed. A subscription platform with recurring billing (like our own PetalLoop-style wallet checkout work) has to handle a renewal payment failing on day 30 differently than an initial payment failing on day 1 — the business logic for "what happens next" is different for each, and treating them all as one generic "pending" state is where recurring-billing bugs live.</p>

      <h2>Signature verification isn't optional, even in staging</h2>
      <p>Every webhook payload needs signature verification against the gateway's shared secret before you trust a single field in it. Skipping this "just for staging, we'll add it before launch" is exactly how it stays skipped — because staging works fine without it, right up until it doesn't in production.</p>

      <h2>Reconciliation is a feature, not an afterthought</h2>
      <p>Every payment-integrated product needs a way to answer "does our database agree with the gateway's records" without manually cross-referencing a dashboard. A scheduled reconciliation job that flags mismatches is what turns a silent data-drift bug into a same-day alert instead of a support ticket three weeks later.</p>

      <blockquote>The happy path in a payment integration is the easy 20%. The webhook retries, the partial states, and the reconciliation job are the 80% that actually determines whether the integration holds up in production.</blockquote>
      <p>If you're scoping a payment integration and the plan only covers the checkout flow, ask specifically about webhook idempotency and reconciliation before writing any code — they're cheap to design in from day one and expensive to retrofit after a real incident.</p>
    `.trim(),
  },
  {
    title: "Facial Recognition Attendance vs Biometric: What We Learned Building an HRMS",
    excerpt:
      "Fingerprint scanners versus camera-based facial recognition for attendance — the real operational tradeoffs we hit building a multi-tenant HRMS with AWS Rekognition, beyond the accuracy specs on paper.",
    category: "HR Tech",
    tags: ["hrms", "facial recognition attendance", "aws rekognition"],
    keywords: [
      "facial recognition attendance system",
      "biometric vs facial recognition attendance",
      "aws rekognition attendance system",
      "hrms attendance automation",
    ],
    eyebrow: "HR TECH · ATTENDANCE",
    icon: ICON_FACE_SCAN,
    authorName: "Vishvajeet Shukla",
    authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
    authorDesignation: "AI & Automation Architect",
    authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
    content: `
      <p>Our own HRMS & Payroll Platform — the one we run internally — uses facial recognition attendance built on AWS Rekognition, not fingerprint biometric scanners. That wasn't the obvious choice going in. Here's the actual tradeoff, past what the spec sheets tell you.</p>

      <h2>Why not fingerprint biometric, the "standard" choice</h2>
      <p>Fingerprint scanners are the default most HRMS vendors ship with, and for good reason on paper — mature tech, cheap hardware, high per-scan accuracy. In practice, they come with operational friction that doesn't show up in a demo: physical contact requirements employees increasingly push back on, scanners that degrade with dust/moisture in non-office environments, and a hardware failure meaning attendance simply stops until someone replaces a unit.</p>

      <h2>What facial recognition actually solves</h2>
      <ul>
        <li><strong>No physical contact, no dedicated hardware to fail.</strong> A camera (often one already in use, or a basic webcam) replaces a single-purpose scanner that can break.</li>
        <li><strong>Faster real-world throughput.</strong> A queue of people filing past fingerprint scanners one at a time is slower than a camera that can process a face in under a second walking past.</li>
        <li><strong>Remote/multi-location friendly.</strong> For a multi-tenant HRMS serving different office setups, a camera-based check-in is far easier to roll out consistently than sourcing and maintaining fingerprint hardware per location.</li>
      </ul>

      <h2>Where facial recognition demands more engineering than biometric</h2>
      <p>This is the part that doesn't show up in a vendor pitch. Camera-based recognition needs real engineering investment that fingerprint scanning mostly gets "for free" from the hardware:</p>
      <ul>
        <li><strong>Lighting variance</strong> — a face-matching pipeline that works in a demo's controlled lighting has to be validated against real office lighting, which changes throughout the day.</li>
        <li><strong>Spoofing resistance</strong> — a system has to distinguish a live person from a photo held up to the camera; this needs deliberate liveness-detection design, not just a match-confidence threshold.</li>
        <li><strong>Enrollment quality</strong> — attendance accuracy is bounded by how good the reference photo captured at onboarding was. A rushed enrollment photo becomes a chronic false-rejection problem months later.</li>
      </ul>

      <h2>What we actually shipped</h2>
      <p>Our HRMS pairs AWS Rekognition for the face-matching pipeline with a confidence threshold tuned conservatively — a low-confidence match routes to a manual fallback (a simple PIN/manual mark) rather than silently rejecting or silently accepting a bad match. That fallback path matters more than the headline accuracy number: a system that fails loudly and gracefully beats one with a marginally higher accuracy spec but no fallback when it's wrong.</p>

      <blockquote>The accuracy percentage on a spec sheet is the least interesting number. What happens when the match is uncertain is what actually determines whether an attendance system holds up in daily use.</blockquote>
      <p>If you're evaluating attendance systems for an HRMS, the real question isn't fingerprint vs. facial recognition in the abstract — it's which one fits your actual physical environment, and whether the vendor has a real answer for what happens on a bad match, not just what happens on a good one.</p>
    `.trim(),
  },
];

const MaitriiBlogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: "" },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    category: { type: String, default: "" },
    tags: { type: [String], default: [] },
    keywords: { type: [String], default: [] },
    authorName: { type: String, default: "Maitrii Infotech" },
    authorEmail: { type: String, default: "" },
    authorDesignation: { type: String, default: "" },
    authorLinkedin: { type: String, default: "" },
    authorX: { type: String, default: "" },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const MaitriiBlogPost =
  mongoose.models.MaitriiBlogPost || mongoose.model("MaitriiBlogPost", MaitriiBlogPostSchema);

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set — run with: node --env-file=.env.local scripts/seed-it-blog-posts.mjs");

  await mongoose.connect(uri);
  const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "blogCovers" });

  for (const post of POSTS) {
    const slug = slugify(post.title);

    const existing = await MaitriiBlogPost.findOne({ slug }).lean();
    if (existing) {
      console.log(`Skipped (slug exists): ${slug}`);
      continue;
    }

    const svg = buildCoverSvg({
      eyebrow: post.eyebrow,
      category: post.category,
      iconSvg: post.icon,
    });
    // GridFS, not public/ — a static file only reaches production if
    // someone remembers to git add + push it; a GridFS row is live the
    // moment this script finishes.
    const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
    const fileId = await uploadToGridFs(bucket, `${slug}.png`, pngBuffer, "image/png");
    const coverImage = `/api/blog/covers/${fileId}`;

    const created = await MaitriiBlogPost.create({
      title: post.title,
      slug,
      excerpt: post.excerpt,
      content: post.content,
      coverImage,
      status: "published",
      publishedAt: new Date(),
      seoTitle: post.title,
      seoDescription: post.excerpt,
      category: post.category,
      tags: post.tags,
      keywords: post.keywords,
      authorName: post.authorName,
      authorEmail: post.authorEmail,
      authorDesignation: post.authorDesignation,
      authorLinkedin: post.authorLinkedin || "",
    });

    console.log(`Created: /blog/${created.slug}  (cover: ${coverImage})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
