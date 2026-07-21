// One-off / rerunnable seed script — creates 2 long-form, original blog posts
// aimed at AdSense-quality content depth + specific search intent (AI
// automation searches, CTO stack-decision searches). Real project ties (no
// invented client names — WhatsApp project is confidential per portfolio.ts).
// Run: node --env-file=.env.local scripts/seed-adsense-posts.mjs
import mongoose from "mongoose";

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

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

const POSTS = [
  {
    title: "How We Built a WhatsApp AI Bot That Handles 500+ Customer Queries a Day",
    excerpt:
      "A breakdown of the RAG pipeline, multi-agent orchestration, and human-override design behind a WhatsApp automation platform that runs a client's customer support around the clock.",
    category: "AI & Machine Learning",
    tags: ["whatsapp automation", "ai chatbot", "rag pipeline", "customer support automation"],
    keywords: [
      "whatsapp ai bot for business",
      "ai customer support automation",
      "rag chatbot architecture",
      "langchain whatsapp integration",
    ],
    coverImage: "/newporjectiamges/whatsappapi.png",
    authorName: "Vishvajeet Shukla",
    authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
    authorDesignation: "AI & Automation Architect",
    content: `
      <p>One of our clients was running customer support the way most growing businesses do: a small team, a shared WhatsApp Business number, and a backlog that got worse every week. The ask wasn't "build us a chatbot" — it was "stop losing customers to slow replies." That distinction shaped every decision below.</p>

      <h2>The problem with a generic chatbot</h2>
      <p>Off-the-shelf WhatsApp bot builders are good at one thing: keyword-triggered menus. They fall apart the moment a customer asks something that wasn't anticipated in a flowchart. For a business with a real product catalog, pricing nuances, and policy edge cases, that's most conversations — not a few.</p>
      <p>What was actually needed was a system that could answer from the business's real, current knowledge — not a hardcoded script — while still knowing when to get out of the way and hand a conversation to a human.</p>

      <h2>Architecture: RAG, not rules</h2>
      <p>We built this as a Retrieval-Augmented Generation (RAG) pipeline rather than a rules engine:</p>
      <ul>
        <li><strong>Knowledge ingestion</strong> — product docs, pricing sheets, and policy documents are chunked and embedded into a vector store, kept in sync as the source documents change.</li>
        <li><strong>Retrieval</strong> — every incoming message is embedded and matched against the vector store for the most relevant chunks, instead of relying on the model's memory or a static prompt.</li>
        <li><strong>Generation</strong> — GPT-4o (via the OpenAI API, orchestrated with LangChain) composes the actual reply using only the retrieved context, which keeps answers grounded in what the business actually offers instead of the model improvising.</li>
        <li><strong>Multi-agent orchestration</strong> — a routing layer classifies intent first (pricing question, order status, complaint, general query) and hands off to a specialized agent per category, rather than one monolithic prompt trying to do everything.</li>
      </ul>

      <h2>Making it feel like a person, not a form</h2>
      <p>Two details mattered more than the AI itself for how the bot actually felt to talk to:</p>
      <ul>
        <li><strong>Natural typing indicators</strong> — messages don't arrive instantly. We simulate the "typing…" state via Socket.IO with a delay proportional to response length, so replies feel like a person composing them, not a script firing.</li>
        <li><strong>Always-available human override</strong> — every conversation carries a live escalation path. If the model's confidence is low, if a customer explicitly asks for a human, or if the intent classifier flags a complaint, the conversation routes to a human agent's queue instantly, with the full AI-generated context attached so nothing has to be repeated.</li>
      </ul>
      <p>That override path is the single most important design decision in the whole system. An AI support bot that can't gracefully fail over to a human is a liability, not a feature.</p>

      <h2>What "500+ queries a day" actually means</h2>
      <p>That number isn't peak-hour marketing math — it's the platform's steady daily volume once it went live, spread across pricing questions, order status checks, and general product queries, with the human queue handling the fraction the AI correctly identified as outside its confidence bar. The point of the system was never to remove humans from support. It was to make sure a customer never waits behind a hundred identical "what are your hours" messages to get to the one that actually needs a person.</p>

      <h2>Lessons that would change how we'd build the next one</h2>
      <ul>
        <li><strong>Retrieval quality beats prompt engineering.</strong> Almost every bad answer we debugged traced back to the retrieval step pulling the wrong chunk, not the model reasoning poorly over good context.</li>
        <li><strong>Confidence thresholds need to be conservative early.</strong> It's much better to over-escalate to a human in month one and tighten the threshold as you gather real transcripts, than to under-escalate and let the bot guess on something it shouldn't.</li>
        <li><strong>Sync the knowledge base like it's production code.</strong> A RAG bot is only as current as its embeddings. If pricing changes and nobody re-runs ingestion, the bot will confidently quote last month's numbers.</li>
      </ul>
      <blockquote>The AI isn't the hard part anymore — routing, escalation, and staying grounded in real data is where a WhatsApp automation project actually succeeds or fails.</blockquote>
      <p>If your team is buried in repetitive WhatsApp queries and evaluating whether AI automation is worth it, the honest answer is: it's worth it once you have enough repetitive volume to justify a real RAG pipeline — not a keyword bot. Happy to talk through where that line sits for your volume.</p>
    `.trim(),
  },
  {
    title: "MERN Stack vs Next.js for Your SaaS MVP — What We've Learned Building 15+ Projects",
    excerpt:
      "A decision framework for choosing between a decoupled MERN stack and a unified Next.js App Router codebase for your next SaaS MVP — drawn from real production systems, not a spec-sheet comparison.",
    category: "Engineering",
    tags: ["mern stack", "nextjs", "saas mvp", "tech stack decision"],
    keywords: [
      "mern stack vs nextjs",
      "best tech stack for saas mvp",
      "nextjs for startups",
      "cto tech stack decision guide",
    ],
    coverImage: "/newporjectiamges/fundlfick.png",
    authorName: "Arvind Kumawat",
    authorEmail: "arvind.kumawat@maitriiinfotech.com",
    authorDesignation: "FullStack Developer",
    content: `
      <p>"Should we build this in MERN or Next.js?" is one of the first questions every founder asks us, and it's usually the wrong question to lead with. The right one is: what does this product actually need to do in year one? Across 15+ production systems we've shipped — from internal HRMS tools to public-facing SaaS — the answer has consistently come down to a handful of concrete factors, not framework preference.</p>

      <h2>What "MERN" and "Next.js" actually mean here</h2>
      <p>By MERN we mean a decoupled architecture: a React single-page app talking to a separate Express/Node.js API, backed by MongoDB, deployed as two (or more) independent services. By Next.js we mean the App Router model: React Server Components, route handlers, and rendering living in one deployable unit, typically shipped to Vercel or a similar edge platform.</p>

      <h2>When we reach for MERN</h2>
      <ul>
        <li><strong>The API serves more than one client.</strong> If a web dashboard, a mobile app, and a partner's third-party integration all need the same endpoints, a standalone Express API is easier to version and secure independently of any one frontend's release cycle.</li>
        <li><strong>Heavy background/real-time workloads.</strong> Projects like our DMS platform (queue-driven job cards, multi-technician assignment, Redis-backed session state) and our campaign dispatch system (AWS SQS/SES fan-out, 100K+ messages/day) run better as long-lived Node processes than inside a request/response serverless model.</li>
        <li><strong>The team is already deep in Express patterns.</strong> Migrating a mature codebase's mental model has a real cost; sometimes the right call is "don't fight the stack you already know well."</li>
      </ul>

      <h2>When we reach for Next.js</h2>
      <ul>
        <li><strong>Public-facing pages need to actually rank.</strong> Marketing pages, pricing pages, and content that needs to be indexed benefit enormously from server rendering and streaming — something a client-only SPA has to bolt on with extra tooling.</li>
        <li><strong>You want one codebase, one deploy.</strong> Our own lending SaaS product, FundFlick, is built this way — Next.js with a multi-tenant Postgres backend — precisely because loan origination, collection, HRMS, and reporting all live in one team's hands, and a single deployable unit means one CI pipeline instead of three.</li>
        <li><strong>Iteration speed matters more than infrastructure control early on.</strong> For an MVP, not having to stand up and maintain a separate API service is a real velocity win in the first few months.</li>
      </ul>

      <h2>Where the tradeoffs actually bite</h2>
      <p>Next.js's server/client component boundary takes real discipline — treating everything as a client component out of habit erases most of the rendering benefit you moved to the framework for. MERN's tradeoff is the mirror image: you get architectural clarity and independent scaling, but you're paying for it in infrastructure — two deployments, two sets of environment configs, and CORS to manage from day one.</p>

      <h2>A simple decision framework</h2>
      <ol>
        <li>Will more than one client (web, mobile, partner API) hit the same backend within year one? → Lean MERN.</li>
        <li>Is public SEO/marketing content core to the product, and is the team small? → Lean Next.js.</li>
        <li>Does the product need long-running background jobs, queues, or heavy real-time state? → Lean MERN, or a hybrid (Next.js frontend + a small dedicated worker service).</li>
        <li>Is this genuinely a first MVP where speed to a working product matters most? → Lean Next.js, and re-evaluate once you know what scale actually looks like.</li>
      </ol>
      <blockquote>Neither stack is "more scalable" in the abstract. The question is always which one matches the shape of the product you're actually building this year — not the one you might build in three.</blockquote>
      <p>We've shipped both, sometimes for the same client at different stages of the same product. If you're mid-decision on your own MVP, happy to walk through which factors apply to your specific case.</p>
    `.trim(),
  },
];

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set — run with: node --env-file=.env.local scripts/seed-adsense-posts.mjs");

  await mongoose.connect(uri);

  for (const post of POSTS) {
    const slug = slugify(post.title);

    const existing = await MaitriiBlogPost.findOne({ slug }).lean();
    if (existing) {
      console.log(`Skipped (slug exists): ${slug}`);
      continue;
    }

    const created = await MaitriiBlogPost.create({
      ...post,
      slug,
      status: "published",
      publishedAt: new Date(),
      seoTitle: post.title,
      seoDescription: post.excerpt,
    });

    console.log(`Created: /blog/${created.slug}  (cover: ${post.coverImage})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
