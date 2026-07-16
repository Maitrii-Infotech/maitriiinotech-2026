"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2, ChevronRight, Play } from "lucide-react";
import "./gardengenai.css";

export default function GardenGenaiCaseStudy() {
  useEffect(() => {
    const steps = document.querySelectorAll(".gg-pipeline-step");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Array.from(steps).indexOf(entry.target);
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, idx * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="gg-scope">
      {/* NAV */}
      <nav className="gg-nav">
        <div className="gg-nav-logo">
          🌿 Garden Genie AI <span>/ Engineering Case Study</span>
        </div>
        <div className="gg-nav-tag">v4.2.0 · Production</div>
      </nav>

      {/* HERO */}
      <section className="gg-hero">
        <div className="gg-section-inner">
          <div className="gg-hero-eyebrow">Case Study · Plant Intelligence Platform</div>
          <h1>
            Five layers of custom<br />
            ML between a photo<br />
            and a <em>diagnosis.</em>
          </h1>
          <p className="gg-hero-sub">
            Garden Genie AI is not a vision API with a prompt in front of it.
            It is a purpose-trained object detection model, a computer vision preprocessing pipeline, a dual-AI cross-validation architecture, and a semantic fuzzy matching engine — deployed as a single production system.
          </p>

          <a
            href="https://play.google.com/store/apps/details?id=com.gardengenie.app"
            target="_blank"
            rel="noopener noreferrer"
            className="gg-play-store-btn"
          >
            <span>Get it on Google Play</span>
            <ChevronRight size={18} />
          </a>

          <div className="gg-hero-stats">
            <div className="gg-hero-stat">
              <div className="gg-hero-stat-val">1</div>
              <div className="gg-hero-stat-label">
                Custom-trained<br />
                YOLO model
              </div>
            </div>
            <div className="gg-hero-stat">
              <div className="gg-hero-stat-val">10</div>
              <div className="gg-hero-stat-label">
                Annotated plant<br />
                species
              </div>
            </div>
            <div className="gg-hero-stat">
              <div className="gg-hero-stat-val">5</div>
              <div className="gg-hero-stat-label">
                Independent AI<br />
                processing stages
              </div>
            </div>
            <div className="gg-hero-stat">
              <div className="gg-hero-stat-val">&lt;2s</div>
              <div className="gg-hero-stat-label">
                End-to-end<br />
                analysis time
              </div>
            </div>
            <div className="gg-hero-stat">
              <div className="gg-hero-stat-val">0</div>
              <div className="gg-hero-stat-label">
                Off-the-shelf<br />
                wrappers used
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NOT A WRAPPER BANNER */}
      <div className="gg-not-wrapper-banner">
        <p>
          Calling this a &quot;ChatGPT wrapper&quot; is like calling an MRI machine
          a &quot;magnet with a display.&quot; <strong>The technology is in what happens between input and output</strong> — and every stage of that pipeline was built, trained, or engineered from scratch.
        </p>
      </div>

      {/* PIPELINE */}
      <section className="gg-pipeline-section gg-section">
        <div className="gg-section-inner">
          <div className="gg-section-eyebrow">Architecture</div>
          <h2 className="gg-section-title">What actually happens between your photo and the result</h2>
          <p className="gg-section-lead">
            Each stage is an independently engineered system. Remove any one and the product breaks. That is what architecture means.
          </p>

          <div className="gg-pipeline">
            {/* Step 1 */}
            <div className="gg-pipeline-step">
              <div className="gg-step-node">01</div>
              <div className="gg-step-body">
                <div className="gg-step-label">Computer Vision · No API Required</div>
                <div className="gg-step-title">Smart Image Intelligence</div>
                <p className="gg-step-desc">
                  Every uploaded image is classified using edge density analysis — a classical computer vision technique using PIL&apos;s FIND_EDGES filter. Edge pixels above a threshold of 30 are counted; edge density above 0.15 (normalized over 10,000 pixels) identifies a close-up shot. Wide shots route differently than close-ups. This runs with zero API calls and zero latency.
                </p>
                <span className="gg-step-tag">PIL FIND_EDGES</span>
                <span className="gg-step-tag">Density Threshold 0.15</span>
                <span className="gg-step-tag">LANCZOS Resampling</span>

                <div className="gg-code-block" data-label="image_utils.py — edge density classifier">
                  <pre>
                    <span className="gg-kw">def</span> <span className="gg-fn">detect_image_type</span>(image_data: <span className="gg-fn">bytes</span>) -&gt; <span className="gg-fn">str</span>:{"\n"}
                    {"    "}
                    <span className="gg-cm"># Resize to 100×100 for fast analysis, convert to greyscale</span>
                    {"\n"}
                    {"    "}small_img = img.resize((<span className="gg-nu">100</span>, <span className="gg-nu">100</span>)).convert(<span className="gg-st">&apos;L&apos;</span>)
                    {"\n"}
                    {"    "}edges = small_img.filter(ImageFilter.FIND_EDGES)
                    {"\n\n"}
                    {"    "}
                    <span className="gg-cm"># Count pixels with strong edge signal</span>
                    {"\n"}
                    {"    "}edge_pixels = <span className="gg-fn">sum</span>(<span className="gg-nu">1</span> <span className="gg-kw">for</span> pixel <span className="gg-kw">in</span> edges.getdata() <span className="gg-kw">if</span> pixel &gt; <span className="gg-nu">30</span>)
                    {"\n"}
                    {"    "}edge_density = edge_pixels / <span className="gg-nu">10000</span>  <span className="gg-cm"># Normalised 0–1</span>
                    {"\n\n"}
                    {"    "}
                    <span className="gg-cm"># Close-ups show fine leaf texture → high edge density</span>
                    {"\n"}
                    {"    "}
                    <span className="gg-kw">return</span> <span className="gg-st">&quot;close_up&quot;</span> <span className="gg-kw">if</span> edge_density &gt; <span className="gg-nu">0.15</span> <span className="gg-kw">else</span> <span className="gg-st">&quot;wide_view&quot;</span>
                  </pre>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="gg-pipeline-step">
              <div className="gg-step-node">02</div>
              <div className="gg-step-body">
                <div className="gg-step-label">Custom ML · Trained from Annotated Data</div>
                <div className="gg-step-title">YOLO Plant Gatekeeper</div>
                <p className="gg-step-desc">
                  A custom-trained YOLOv8 model (<code>best.pt</code>) runs inference on the best-selected image. Critically, YOLO does not identify the plant species — it acts as a binary guard: is there a plant in this image? If not, the request is killed immediately before any OpenAI API call is made. This protects cost, latency, and result quality simultaneously.
                </p>
                <span className="gg-step-tag">YOLOv8 · best.pt</span>
                <span className="gg-step-tag">10 annotated species</span>
                <span className="gg-step-tag">Confidence max selection</span>

                <div className="gg-highlight-block">
                  <p>
                    Training a domain-specific YOLO model required annotated image datasets for 10 Indian houseplant species under real household conditions — variable lighting, potted plants, partial occlusion, mixed backgrounds. The resulting <strong>learned feature weights</strong> are irreproducible without that training pipeline.
                  </p>
                </div>

                <div className="gg-code-block" data-label="analyze_service.py — YOLO gatekeeper">
                  <pre>
                    yolo_results = model(<span className="gg-st">&quot;/tmp/temp_detect.jpg&quot;</span>, verbose=<span className="gg-kw">False</span>)
                    {"\n"}
                    detections = yolo_results[<span className="gg-nu">0</span>].boxes
                    {"\n\n"}
                    <span className="gg-kw">if</span> <span className="gg-fn">len</span>(detections) == <span className="gg-nu">0</span>:
                    {"\n"}
                    {"    "}
                    <span className="gg-kw">return</span> &#123;<span className="gg-st">&quot;success&quot;</span>: <span className="gg-kw">False</span>,
                    {"\n"}
                    {"            "}<span className="gg-st">&quot;error&quot;</span>: <span className="gg-st">&quot;No plant detected in image&quot;</span>&#125;
                    {"\n"}
                    {"    "}
                    <span className="gg-cm"># ↑ Request stops here. No OpenAI call made.</span>
                    {"\n\n"}
                    <span className="gg-cm"># Highest-confidence detection wins</span>
                    {"\n"}
                    confidences = detections.conf.cpu().numpy()
                    {"\n"}
                    best_det_idx = confidences.argmax()
                    {"\n"}
                    yolo_confidence = <span className="gg-fn">float</span>(confidences[best_det_idx])
                    {"\n"}
                    yolo_class_name = model.names[<span className="gg-fn">int</span>(detections.cls[best_det_idx].item())]
                  </pre>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="gg-pipeline-step">
              <div className="gg-step-node">03</div>
              <div className="gg-step-body">
                <div className="gg-step-label">Dual-AI Cross-Validation · Independent Pipelines</div>
                <div className="gg-step-title">GPT-4o Plant Pathologist</div>
                <p className="gg-step-desc">
                  All uploaded images (not just the best one) are sent to GPT-4o independently — with no knowledge of what YOLO detected. Two AI systems, two independent verdicts. This is cross-validation borrowed from clinical diagnostics. Temperature is set to 0.0 — this is a measurement instrument, not a creative tool. Every run must produce the same output for the same input.
                </p>
                <span className="gg-step-tag">GPT-4o vision</span>
                <span className="gg-step-tag">Temperature 0.0</span>
                <span className="gg-step-tag">10-species whitelist</span>
                <span className="gg-step-tag">70% confidence gate</span>

                <div className="gg-code-block" data-label="analyze_service.py — pathology prompt (excerpt)">
                  <pre>
                    <span className="gg-st">
                      &quot;&quot;&quot;You are an expert plant pathologist specialising in Indian houseplants.
                      {"\n\n"}
                      SUPPORTED PLANTS (identify ONLY these 10):
                      {"\n"}
                      {"  "}Rosa · Dypsis lutescens · Hibiscus rosa-sinensis
                      {"\n"}
                      {"  "}Codiaeum variegatum · Spathiphyllum · Sansevieria trifasciata
                      {"\n"}
                      {"  "}Solanum lycopersicum · Ficus lyrata · Epipremnum aureum
                      {"\n"}
                      {"  "}Murraya koenigii
                      {"\n\n"}
                      RULES:
                      {"\n"}
                      {"  "}- Plant NOT in list OR confidence &lt;70% → return &quot;Unknown&quot;
                      {"\n"}
                      {"  "}- BE SPECIFIC: &apos;Nutrient deficiency&apos; → name the NUTRIENT
                      {"\n"}
                      {"    "}(Iron / Nitrogen / Magnesium / Calcium / Phosphorus / Potassium)
                      {"\n"}
                      {"  "}- Evidence-based only. Do not hallucinate.
                      {"\n"}
                      &quot;&quot;&quot;
                    </span>
                  </pre>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="gg-pipeline-step">
              <div className="gg-step-node">04</div>
              <div className="gg-step-body">
                <div className="gg-step-label">Post-Processing · Domain Rule Enforcement</div>
                <div className="gg-step-title">Nutrient Specificity & JSON Extraction</div>
                <p className="gg-step-desc">
                  After GPT-4o responds, a custom JSON extractor handles three output formats (clean JSON, markdown-fenced JSON, JSON embedded in prose). A second post-processing pass enforces domain rules: if the model returns a generic nutrient deficiency, the specific chemical symbol is resolved automatically. A farmer needs to know whether to buy an iron chelate or a nitrogen fertiliser — that distinction is clinically critical.
                </p>
                <span className="gg-step-tag">Regex JSON extraction</span>
                <span className="gg-step-tag">Brace-matching parser</span>
                <span className="gg-step-tag">Chemical symbol resolution</span>

                <div className="gg-code-block" data-label="analyze_service.py — nutrient specificity enforcement">
                  <pre>
                    <span className="gg-kw">if</span> <span className="gg-st">&quot;nitrogen&quot;</span> <span className="gg-kw">in</span> disease_lower <span className="gg-kw">and</span> <span className="gg-st">&quot;deficiency&quot;</span> <span className="gg-kw">in</span> disease_lower:
                    {"\n"}
                    {"    "}diagnosis[<span className="gg-st">&quot;disease_scientific_name&quot;</span>] = <span className="gg-st">&quot;N (Nitrogen)&quot;</span>
                    {"\n"}
                    <span className="gg-kw">elif</span> <span className="gg-st">&quot;iron&quot;</span> <span className="gg-kw">in</span> disease_lower <span className="gg-kw">and</span> <span className="gg-st">&quot;deficiency&quot;</span> <span className="gg-kw">in</span> disease_lower:
                    {"\n"}
                    {"    "}diagnosis[<span className="gg-st">&quot;disease_scientific_name&quot;</span>] = <span className="gg-st">&quot;Fe (Iron)&quot;</span>
                    {"\n"}
                    <span className="gg-kw">elif</span> <span className="gg-st">&quot;magnesium&quot;</span> <span className="gg-kw">in</span> disease_lower <span className="gg-kw">and</span> <span className="gg-st">&quot;deficiency&quot;</span> <span className="gg-kw">in</span> disease_lower:
                    {"\n"}
                    {"    "}diagnosis[<span className="gg-st">&quot;disease_scientific_name&quot;</span>] = <span className="gg-st">&quot;Mg (Magnesium)&quot;</span>
                    {"\n"}
                    <span className="gg-cm"># ... Ca (Calcium), P (Phosphorus), K (Potassium)</span>
                  </pre>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="gg-pipeline-step">
              <div className="gg-step-node">05</div>
              <div className="gg-step-body">
                <div className="gg-step-label">Semantic Matching · Custom Similarity Engine</div>
                <div className="gg-step-title">Fuzzy Product Recommendation</div>
                <p className="gg-step-desc">
                  A custom two-phase similarity engine matches the AI diagnosis against a proprietary product database. Phase 1 tries scientific name + disease. Phase 2 falls back to common name + disease. Each comparison uses Python&apos;s SequenceMatcher (Ratcliff/Obershelp algorithm) with a 70% threshold. A faster second path uses RapidFuzz (C extension) with configurable disease/plant weighting (60%/40%). No external service is involved.
                </p>
                <span className="gg-step-tag">SequenceMatcher</span>
                <span className="gg-step-tag">RapidFuzz (C extension)</span>
                <span className="gg-step-tag">2-phase fallback</span>
                <span className="gg-step-tag">In-memory cache</span>

                <div className="gg-code-block" data-label="products.py — two-phase fuzzy matching">
                  <pre>
                    <span className="gg-cm"># Phase 1: scientific name + disease → product DB</span>
                    {"\n"}
                    plant_sim = <span className="gg-fn">calculate_similarity</span>(plant_scientific_name, product.scientific_name)
                    {"\n"}
                    disease_sim = <span className="gg-fn">calculate_similarity</span>(disease_name, product.disease)
                    {"\n"}
                    combined = (plant_sim <span className="gg-op">*</span> <span className="gg-nu">0.5</span>) <span className="gg-op">+</span> (disease_sim <span className="gg-op">*</span> <span className="gg-nu">0.5</span>)
                    {"\n\n"}
                    <span className="gg-cm"># Phase 2 (fallback): common name + disease</span>
                    {"\n"}
                    <span className="gg-kw">if</span> best_score <span className="gg-op">&lt;</span> threshold <span className="gg-kw">and</span> plant_common_name:
                    {"\n"}
                    {"    "}plant_sim = <span className="gg-fn">calculate_similarity</span>(plant_common_name, product.scientific_name)
                    {"\n"}
                    {"    "}combined = (plant_sim <span className="gg-op">*</span> <span className="gg-nu">0.5</span>) <span className="gg-op">+</span> (disease_sim <span className="gg-op">*</span> <span className="gg-nu">0.5</span>)
                    {"\n\n"}
                    <span className="gg-kw">return</span> match <span className="gg-kw">if</span> best_score <span className="gg-op">&gt;=</span> <span className="gg-nu">0.70</span> <span className="gg-kw">else</span> <span className="gg-kw">None</span>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING DEPTH */}
      <section style={{ backgroundColor: "var(--white)" }} className="gg-section">
        <div className="gg-section-inner">
          <div className="gg-section-eyebrow">Backend Engineering</div>
          <h2 className="gg-section-title">Production-grade infrastructure that makes AI usable at scale</h2>
          <p className="gg-section-lead">The AI is only as good as the system surrounding it. These are the engineering decisions that make Garden Genie AI reliable in production.</p>

          <div className="gg-depth-grid">
            <div className="gg-depth-card">
              <div className="gg-depth-card-icon">
                <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </div>
              <h3>Parallel Async S3 Uploads</h3>
              <p>All uploaded images are stored to AWS S3 simultaneously using <code>asyncio.gather()</code>. Sequential uploads would add N × upload_time to total latency. With gather, the overhead is always the time of a single upload regardless of image count.</p>
            </div>

            <div className="gg-depth-card">
              <div className="gg-depth-card-icon">
                <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
              </div>
              <h3>Non-Blocking Database Persistence</h3>
              <p>Database writes never block the HTTP response. FastAPI&apos;s <code>BackgroundTasks</code> schedules the database insert <em>after</em> the response is already sent. Users receive their diagnosis result without waiting for any I/O.</p>
            </div>

            <div className="gg-depth-card">
              <div className="gg-depth-card-icon">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg>
              </div>
              <h3>PostgreSQL Connection Resilience</h3>
              <p><code>pool_pre_ping=True</code>, keepalives (idle: 30s, interval: 10s, count: 5), and 1-hour connection recycling prevent the stale-connection 500 errors common with serverless PostgreSQL like Neon.</p>
            </div>

            <div className="gg-depth-card">
              <div className="gg-depth-card-icon">
                <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              </div>
              <h3>In-Memory Product Cache</h3>
              <p>Products are loaded from PostgreSQL into a Python list at startup. Every product search scans in-memory rather than querying the database — sub-millisecond search time for any realistic catalog size, regardless of load.</p>
            </div>

            <div className="gg-depth-card">
              <div className="gg-depth-card-icon">
                <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              </div>
              <h3>OTP + JWT Authentication</h3>
              <p>Mobile-first authentication via E2A SMS gateway for Indian numbers. OTP stored with 5-minute TTL, deleted on successful verification. Persistent JWT issued on verification — appropriate for mobile apps where session re-authentication is friction.</p>
            </div>

            <div className="gg-depth-card">
              <div className="gg-depth-card-icon">
                <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
              </div>
              <h3>Excel Import with Fuzzy Plant Mapping</h3>
              <p>Product database is seeded from Excel at startup. If a row has a common plant name but no scientific name, the system fuzzy-matches it against a Plant Map to resolve it automatically. Low-confidence matches are logged for human review; bad data is skipped, not inserted.</p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="gg-decision-section gg-section">
        <div className="gg-section-inner">
          <div className="gg-section-eyebrow" style={{ color: "rgba(74,222,128,0.6)" }}>The Wrapper Question — Answered Directly</div>
          <h2 className="gg-section-title">What a wrapper does vs. what this system does</h2>
          <p className="gg-section-lead">Layer by layer.</p>

          <table className="gg-comparison-table">
            <thead>
              <tr>
                <th className="gg-th-layer">Stage</th>
                <th className="gg-th-wrapper">A Generic Wrapper</th>
                <th className="gg-th-ours">Garden Genie AI</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="gg-td-layer">Image Input</td>
                <td className="gg-td-wrapper">Accepts any image, forwards as-is</td>
                <td className="gg-td-ours">Classifies as close-up vs. wide-view using edge density analysis; applies type-aware LANCZOS optimisation; selects best image from multi-upload</td>
              </tr>
              <tr>
                <td className="gg-td-layer">Plant Detection</td>
                <td className="gg-td-wrapper">None. Sends all images to vision API regardless</td>
                <td className="gg-td-ours">Custom-trained YOLO model confirms plant presence; rejects non-plant images before any LLM call; returns class and confidence from learned weights</td>
              </tr>
              <tr>
                <td className="gg-td-layer">Species ID</td>
                <td className="gg-td-wrapper">Open-ended vision prompt, any output accepted</td>
                <td className="gg-td-ours">Whitelist of 10 species; 70% confidence gate; independent of YOLO result (cross-validation); structured JSON schema enforced</td>
              </tr>
              <tr>
                <td className="gg-td-layer">Disease Diagnosis</td>
                <td className="gg-td-wrapper">&quot;What&apos;s wrong with this plant?&quot; prompt</td>
                <td className="gg-td-ours">Structured pathology protocol: abiotic-first assessment, systemic vs. isolated damage, specific nutrient chemical symbols enforced in post-processing</td>
              </tr>
              <tr>
                <td className="gg-td-layer">AI Response</td>
                <td className="gg-td-wrapper">Free text displayed directly to user</td>
                <td className="gg-td-ours">JSON extracted via regex + brace-matching parser handling 3 output formats; schema validated; domain rules applied; temperature 0.0 for determinism</td>
              </tr>
              <tr>
                <td className="gg-td-layer">Product Match</td>
                <td className="gg-td-wrapper">None</td>
                <td className="gg-td-ours">Two-phase weighted fuzzy similarity engine (SequenceMatcher + RapidFuzz); 70% threshold; scientific-name-first with common-name fallback; in-memory product cache</td>
              </tr>
              <tr>
                <td className="gg-td-layer">Storage</td>
                <td className="gg-td-wrapper">None</td>
                <td className="gg-td-ours">Parallel async S3 uploads; PostgreSQL persistence via background task; UUID-tracked detection history per user</td>
              </tr>
              <tr>
                <td className="gg-td-layer">Auth</td>
                <td className="gg-td-wrapper">None or API key passthrough</td>
                <td className="gg-td-ours">SMS OTP via E2A gateway; JWT; dual endpoints (authenticated with YOLO + unauthenticated direct mode)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{ backgroundColor: "var(--card-bg)" }} className="gg-section">
        <div className="gg-section-inner">
          <div className="gg-section-eyebrow">Technology</div>
          <h2 className="gg-section-title">Full-stack, production-deployed</h2>
          <p className="gg-section-lead">Every component chosen for reliability and correctness in the Indian market context.</p>

          <div className="gg-stack-grid">
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">ML Model</div><div className="gg-stack-pill-name">YOLOv8 (custom)</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Vision AI</div><div className="gg-stack-pill-name">GPT-4o</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Backend</div><div className="gg-stack-pill-name">FastAPI + Uvicorn</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Language</div><div className="gg-stack-pill-name">Python 3.11</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Database</div><div className="gg-stack-pill-name">Neon PostgreSQL</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">ORM</div><div className="gg-stack-pill-name">SQLAlchemy</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Image Storage</div><div className="gg-stack-pill-name">AWS S3</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Compute</div><div className="gg-stack-pill-name">AWS EC2 (Ubuntu)</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Containers</div><div className="gg-stack-pill-name">Docker + Compose</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Mobile</div><div className="gg-stack-pill-name">React Native 0.81</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Mobile SDK</div><div className="gg-stack-pill-name">Expo SDK 54</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">JS Engine</div><div className="gg-stack-pill-name">Hermes</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Image Processing</div><div className="gg-stack-pill-name">Pillow (PIL)</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Fuzzy Match</div><div className="gg-stack-pill-name">RapidFuzz</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">SMS / OTP</div><div className="gg-stack-pill-name">E2A Gateway</div></div>
            <div className="gg-stack-pill"><div className="gg-stack-pill-cat">Auth</div><div className="gg-stack-pill-name">JWT (python-jose)</div></div>
          </div>
        </div>
      </section>

      {/* EXPERTISE SUMMARY */}
      <section style={{ backgroundColor: "var(--white)" }} className="gg-section">
        <div className="gg-section-inner">
          <div className="gg-section-eyebrow">Expertise Map</div>
          <h2 className="gg-section-title">Domains of engineering expertise demonstrated</h2>

          <div className="gg-expertise-grid">
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">Machine Learning</div>
              <div className="gg-expertise-cell-what">Custom YOLO model trained on 10 annotated Indian plant species with domain-specific visual conditions</div>
            </div>
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">Object Detection</div>
              <div className="gg-expertise-cell-what">YOLO deployed as binary gatekeeper — separates detection from classification with highest-confidence box selection</div>
            </div>
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">Computer Vision</div>
              <div className="gg-expertise-cell-what">Edge density analysis (FIND_EDGES + pixel counting) for image type classification with zero API dependency</div>
            </div>
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">Prompt Engineering</div>
              <div className="gg-expertise-cell-what">Zero-temperature structured pathology prompt with species whitelist, confidence gate, and domain constraints enforced in post-processing</div>
            </div>
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">AI Architecture</div>
              <div className="gg-expertise-cell-what">Dual-model cross-validation: YOLO and GPT-4o run independently; confirmation bias eliminated by design</div>
            </div>
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">NLP / Fuzzy Matching</div>
              <div className="gg-expertise-cell-what">Two-phase weighted similarity engine using SequenceMatcher and RapidFuzz with calibrated threshold and fallback strategy</div>
            </div>
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">Backend Engineering</div>
              <div className="gg-expertise-cell-what">FastAPI with Domain Driven Design: async S3 uploads, background DB writes, connection pooling with keepalives</div>
            </div>
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">Data Engineering</div>
              <div className="gg-expertise-cell-what">Excel import pipeline with fuzzy scientific name resolution, confidence thresholds, and unmapped-plant logging</div>
            </div>
            <div className="gg-expertise-cell">
              <div className="gg-expertise-cell-domain">Mobile Engineering</div>
              <div className="gg-expertise-cell-what">React Native with guided two-shot capture, SVG circular progress animation, client-side fuzzy plant validation, and staged result reveal</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="gg-footer">
        <div className="gg-f-brand">🌿 Garden Genie AI</div>
        <p>v4.2.0 · Production · hydrofarmtech.com</p>
        <Link href="/portfolio" className="gg-footer-cta-btn">
          <span>Back to Portfolio</span>
          <ArrowRight size={14} />
        </Link>
      </footer>
    </div>
  );
}
