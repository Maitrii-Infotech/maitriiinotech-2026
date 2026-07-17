# Maitrii Infotech — FINAL Portfolio Content
## 21 Projects · Ready to paste into website
## Last updated: July 2026

---

# DISPLAY ORDER & FILTER TAGS
## Add these filter buttons above the portfolio grid

[ All ] [ AI & Machine Learning ] [ Mobile Apps ] [ Fintech & Payments ]
[ Logistics & Operations ] [ Healthcare ] [ E-Commerce ] [ HR Tech ]
[ Own Products ] [ Design Delivered ]

---

# TIER 1 — FLAGSHIP PROJECTS
### Row 1 on portfolio page

---

## 01 — FundFlick
**Filter Tags:** Fintech & Payments · Own Products
**Badge:** Own Product
**Status:** Live
**Link:** fundflick.in
**Industry:** Banking & Financial Services

**Card Title:** FundFlick — Loan Management SaaS Platform

**Short Description (for portfolio card):**
A full-stack SaaS platform covering loan origination, collection, bookkeeping, HRMS, task management, and smart reporting — built and owned by Maitrii Infotech.

**Full Description (for project detail page):**
FundFlick is Maitrii Infotech's own fintech product — a comprehensive loan management SaaS platform built for modern lending operations. Rather than solving one piece of the lending workflow, FundFlick covers the full lifecycle: from application intake through credit assessment, disbursement, collection, and financial reporting — in a single unified system.

**What was built:**
- End-to-end Loan Origination System with multi-organization architecture and strict data isolation between tenants
- Collection module with field agent workflows, GPS-based collateral capture, and complete audit trails
- Built-in HRMS and payroll engine — live in production at Maitrii and available to lending clients
- Bookkeeping and financial ledger module for loan-level reconciliation
- Smart reporting and analytics dashboard with exportable insights
- Role-based access control across Sales, Credit Manager, Back Office, Collection, and Admin personas
- Full CI/CD pipeline across dev, pre-production, and production environments

**Tech Stack:**
Next.js · TypeScript · Node.js · PostgreSQL · Prisma · Redis · CI/CD · Multi-Tenant Architecture · RBAC

**Outcome:**
A production-grade fintech SaaS platform — Maitrii's own product — demonstrating the team's ability to architect, build, and ship complex financial software end to end.

---

## 02 — Genie AI
**Filter Tags:** AI & Machine Learning · Mobile Apps · Own Products
**Badge:** Live on Play Store
**Status:** Live
**Client:** Hydro Farm Technologies Private Limited (Naresh Gupta) — named
**Industry:** AgriTech / AI

**Card Title:** Genie AI — Plant Disease Diagnosis on Android

**Short Description:**
A custom-trained YOLO + GPT-4o plant disease diagnosis app — live on Google Play Store. Not a wrapper. A real ML pipeline with species detection, structured pathology analysis, and treatment product matching.

**Full Description:**
Genie AI is a mobile AI application that diagnoses plant diseases from a photo. What makes it different from generic "AI wrappers" is the engineering underneath: a custom-trained YOLO model acts as a gatekeeper before any LLM call is made, GPT-4o runs structured pathology analysis at zero temperature, and a two-phase fuzzy matching engine links the diagnosis to specific treatment products.

**What was built:**
- Custom-trained YOLOv8 model detecting plant presence and classifying species across 10 Indian plant varieties
- GPT-4o structured pathology protocol: abiotic-first assessment, systemic vs. isolated damage classification, chemical symbols enforced in post-processing
- Edge density analysis for image type classification (close-up vs. wide-view) with zero API dependency
- Two-phase weighted fuzzy product matching engine using SequenceMatcher + RapidFuzz with in-memory product cache
- Parallel async S3 uploads with PostgreSQL history persistence via background tasks
- SMS OTP authentication via E2A gateway with JWT session management
- React Native mobile app with guided two-shot capture, SVG circular progress animation, and staged result reveal
- Dockerized FastAPI backend on AWS EC2

**Tech Stack:**
Python · FastAPI · YOLOv8 (custom trained) · GPT-4o · React Native · Expo SDK 54 · PostgreSQL · AWS S3/EC2 · Docker · RapidFuzz · Pillow

**Outcome:**
Live on Google Play Store. Dual-model cross-validation architecture eliminates confirmation bias. Sub-millisecond product search via in-memory cache. A real ML system, not a prompt wrapper.

---

## 03 — Chronicle
**Filter Tags:** Mobile Apps
**Badge:** iOS & Android
**Status:** Live — App Store & Play Store
**Client:** Private
**Industry:** Personal Legacy / Consumer Tech

**Card Title:** Chronicle — Personal Legacy App for iOS & Android

**Short Description:**
A subscription-based mobile app letting users build a personal profile — Q&A, photo albums, and legacy content — and grant trusted "Protectors" granular access. Live on both App Store and Google Play.

**Full Description:**
Chronicle gives people a secure, structured way to preserve what matters — answers to important questions, photo memories, and critical information — and designate trusted contacts ("Protectors") who can access it when needed. The full feature set sits behind a subscription, with real in-app purchases through both Google Play and Apple IAP.

**What was built:**
- Full React Native app on Expo SDK 54 shipped to both iOS App Store and Google Play Store
- Protector system with per-connection permission management — users control exactly what each trusted contact can access
- In-app purchases via react-native-iap for both Google Play and Apple IAP, with server-side verification through Google Play RTDN and Apple shared-secret receipt validation
- Atomic subscription ledger keyed on purchaseToken to prevent duplicate records from race conditions
- Google Play Offers integration for promotional pricing with promo code matching in-app
- Real-time notifications via Socket.IO, Firebase Cloud Messaging push notifications, and SES transactional email
- Admin dashboard (React 19 + Vite + shadcn/Radix UI) with drag-and-drop content management, coupon system, and user oversight
- GitHub Actions CI/CD → AWS EC2 via PM2 for backend and dashboard; EAS for mobile production builds

**Tech Stack:**
React Native · Expo SDK 54 · Node.js · Express 5 · MongoDB · AWS S3/SES/SNS · Firebase FCM · Socket.IO · TanStack Query · Zustand · Zod · shadcn/Radix UI · Google Play RTDN · Apple IAP · GitHub Actions

**Outcome:**
Production mobile app live on both major stores — real subscription billing through Google Play and Apple IAP, server-side purchase verification, full admin panel, and automated CI/CD deployment.

---

## 04 — WhatsApp AI Automation Platform
**Filter Tags:** AI & Machine Learning
**Badge:** Private Client
**Status:** Delivered
**Client:** Private
**Industry:** Customer Service / Business Automation

**Card Title:** WhatsApp AI Platform — Automated Customer Conversations at Scale

**Short Description:**
A full-stack WhatsApp automation platform that handles incoming customer conversations using a RAG knowledge base — with natural typing indicators, multi-agent orchestration, and always-available human override.

**Full Description:**
Businesses on WhatsApp face a scaling problem: every conversation needs a human. This platform solves it by intercepting incoming messages, generating knowledge-grounded AI responses, and delivering them with natural typing indicators — while keeping a human agent one click away from taking control at any moment.

**What was built:**
- WhatsApp session lifecycle management: QR-based connection, live status monitoring, graceful disconnect handling, stateful reconnection guard
- RAG pipeline: document ingestion, vector-indexed storage, semantic retrieval, and full knowledge base lifecycle management for business-specific context
- Multi-agent AI orchestration with configurable system prompts per deployment and lead coordinator workflows
- Natural typing indicator simulation for human-like response pacing
- Human override: agents intercept any conversation instantly, disabling AI for that session
- SSE streaming delivering AI responses token-by-token into live chat interfaces
- Persistent conversation history with full session replay for audit and quality review
- Outbound messaging API for proactive campaigns, follow-ups, and transactional notifications

**Tech Stack:**
Node.js · LangChain · OpenAI API · RAG Pipeline · MongoDB · Next.js · Socket.IO · SSE Streaming · Vector Search · bcrypt · JWT

**Outcome:**
24/7 automated customer conversation coverage — knowledge-grounded, multi-agent, with human control maintained at all times.

---

## 05 — Fleet & Logistics TMS
**Filter Tags:** Logistics & Operations
**Badge:** Private Client
**Status:** Live in Production
**Client:** Private (regional freight operator)
**Industry:** Freight & Fleet Management

**Card Title:** Fleet & Logistics TMS — Full Transportation Management System

**Short Description:**
A complete Transportation Management System with live GPS fleet tracking, admin and client portals, end-to-end dispatch workflows, and full billing and ledger reconciliation — live in production.

**Full Description:**
A logistics provider was running its entire trucking fleet on spreadsheets and phone calls. This platform replaced all of it — giving operations staff and clients real-time visibility into every booking, truck, driver, and invoice from a single system, accessible as a Progressive Web App from the field.

**What was built:**
- 77 distinct API endpoints, 17 core data models, 32 frontend page routes
- Separate Admin/Operations and Client self-service portals with RBAC and route protection by user type
- Live GPS fleet tracking via third-party telematics API with real-time map views and historical trip reporting
- End-to-end booking and dispatch workflow from client intake through job assignment and route planning
- Driver and vehicle fleet management with digital truck inspection records and automated toll/mileage tracking
- Integrated billing suite covering invoicing, payments, settlements, and client ledgers for full financial reconciliation
- Real-time in-app chat and notifications between admin and client on Socket.IO backbone
- Serwist-powered PWA for field access with automated off-hours driving alerts via node-cron

**Tech Stack:**
Next.js (App Router) · React · TypeScript · Tailwind CSS · shadcn/Radix UI · Node.js · Express · MongoDB · Socket.IO · AWS S3/SES · GPS Telematics API · PWA · node-cron

**Outcome:**
Single unified system replacing fragmented spreadsheets and phone coordination — real-time fleet visibility, self-service client access, and structured billing for a live freight operation.

---

## 06 — HRMS & Payroll Platform
**Filter Tags:** HR Tech · AI & Machine Learning
**Badge:** Live — Used Internally
**Status:** Live in Production
**Client:** Internal (Maitrii Infotech) + enterprise clients
**Industry:** Human Resources / Workforce Management

**Card Title:** HRMS & Payroll — Multi-Tenant HR Platform with AI Assistant

**Short Description:**
A multi-tenant HRMS with automated payroll, facial recognition attendance, an AI HR assistant, and PF/ESI/TDS statutory compliance — live and in use at Maitrii Infotech.

**Full Description:**
Managing HR across multiple organizations with different attendance modes, compliance requirements, and payroll structures is complex. This platform handles all of it — from QR code and facial recognition attendance through automated payroll calculation and one-click payslip generation — for multiple organizations on a single deployment.

**What was built:**
- Multi-tenant SaaS architecture with strict per-organization data isolation via slug-based tenant-resolver middleware
- Multi-modal attendance: JWT-rotated QR scanning, facial recognition (Sharp), GPS geo-fencing, biometric device integration
- Automated shift-status inference (Present/Late/Half-Day) across On-Site, Remote, and Hybrid modes
- Role-aware AI HR Assistant using OpenAI tool-calling with 16 data-access functions strictly scoped by user role
- Automated payroll engine: PF (12% employer/employee), ESI (3.25%/0.75%), TDS, pro-rata computation
- Puppeteer-based PDF payslip generation with push notification and email delivery
- HR letters suite: Appointment, Relieving, NOC, F&F Settlement, Experience Letter — with rich text editor for HR customization
- GitHub Actions CI/CD → AWS EC2 zero-downtime deployment via PM2 + Nginx

**Tech Stack:**
React.js · Redux Toolkit · Node.js · Express.js · MongoDB · OpenAI API · Firebase Admin SDK · Puppeteer · Sharp · JWT · AWS EC2/S3 · GitHub Actions · PM2 · Nginx

**Outcome:**
100% elimination of manual payslip calculations. Single-click payroll run. HR letters in under 30 seconds. Zero-downtime automated deployment. Running live at Maitrii Infotech.

---

## 07 — SparkServe DMS
**Filter Tags:** Logistics & Operations
**Badge:** Delivered
**Status:** Delivered
**Client:** SparkServe (named)
**Industry:** Automotive Service & Repair

**Card Title:** SparkServe — Automotive Dealer Management System

**Short Description:**
A complete DMS covering every stage of a vehicle service visit — digital intake, token queue, job cards, multi-technician assignment, inventory, TVS-standard invoicing, and gate pass clearance. Six role profiles, AWS Rekognition OCR number plate scanning.

**Full Description:**
A multi-brand automotive service centre was running entirely on paper job cards, physical token queues, and manual billing. SparkServe replaced all of it — from the moment a vehicle arrives through final customer sign-off — with a digital system covering every staff role and every operational step.

**What was built:**
- Digital vehicle intake with customer registration, KYC capture, pre-service inspection, and condition photo logging via AWS S3
- AWS Rekognition OCR for automatic number plate scanning during vehicle registration
- Real-time digital token queue with High/Normal priority levels for walk-in and appointment customers
- Multi-technician job card system with live status visibility and progress tracking across all workshop bays
- Technician-facing interface for recording work done, parts consumed, additional findings, and inspection notes
- Inventory and spare parts management with automatic real-time stock depletion tied to job execution
- Value-Added Services (VAS) module with tiered pricing and upsell workflows
- Automated invoice generation in TVS industry-standard certified format with GST computation
- Customer handover workflow with digital sign-off and gate pass clearance
- AMC billing, issuance, and renewal tracking for recurring service customers
- RBAC across 6 profiles: Admin, Service Advisor, Technician, Parts Store, Billing, Customer Portal
- Redis-backed caching delivering 30% faster API response times

**Tech Stack:**
React.js · Node.js · TypeScript · Express.js v5 · MongoDB · AWS S3 · AWS Rekognition OCR · Firebase FCM · Redis · Puppeteer · JWT · PM2 · Nginx

**Outcome:**
Complete paperless workshop operations. Automated invoice generation reduced billing from 10–15 minutes to under 60 seconds. Real-time job tracking across all bays. 30% faster API responses via Redis caching.

---

# TIER 2 — STRONG CLIENT DELIVERIES
### Row 2 & 3 on portfolio page

---

## 08 — Campaign Portal
**Filter Tags:** AI & Machine Learning · Logistics & Operations
**Badge:** Private Client
**Status:** Delivered
**Client:** Private
**Industry:** Marketing Technology / Automation

**Card Title:** Campaign Portal — 100,000+ Messages Per Day, Multi-Channel

**Short Description:**
A production-grade multi-channel campaign platform dispatching bulk Email, SMS, and IVR voice campaigns through a fully queue-driven, event-based pipeline. 35% throughput gain. 40% latency reduction. 80% less manual monitoring.

**Full Description:**
High-volume campaign infrastructure breaks under load — message duplication errors, memory blowouts, vendor blockages, no audit visibility. This platform was engineered from the ground up to handle millions of contacts across multiple channels without any of those failure modes.

**What was built:**
- End-to-end campaign creation: schedule settings, audience segments, multi-channel workflows, reusable templates
- Cron-based scheduler polling for due campaigns and enqueuing onto primary AWS SQS queues
- Large-scale lead ingestion from multi-million-record S3 files using controlled batch streaming to keep memory bounded
- Two-stage SQS pipeline routing validated batches to dynamic channel-specific queues for independent horizontal scaling
- Engagement-driven follow-up system automatically triggering campaigns based on open/click events
- High-volume SQS consumers with concurrency control, backpressure handling, and dead-letter-queue (DLQ) integration
- Deduplication, vendor failover, and real-time audit visibility throughout

**Tech Stack:**
TypeScript · React.js · Redux Toolkit · Node.js · Express.js · MongoDB · MySQL · AWS SES/SQS/S3 · Redis

**Outcome:**
35% improvement in system throughput. 40% reduction in processing latency. 80% cut in manual campaign monitoring effort. Reliable, auditable delivery of 100,000+ multi-channel messages daily.

---

## 09 — Aakhripal
**Filter Tags:** Mobile Apps
**Badge:** Live SaaS
**Status:** Live
**Link:** aakhripal.com
**Client:** Named (can link)
**Industry:** LegalTech / HealthTech / Estate Planning

**Card Title:** Aakhripal — India's Digital Legacy Planning Platform

**Short Description:**
A secure SaaS for individuals to record assets, digital accounts, nominees, and final wishes — with family access gated behind verified death-certificate release. Live at ₹5,100 one-time lifetime pricing.

**Full Description:**
When someone passes away, their family faces a mountain of administrative decisions — often with no record of the deceased's wishes, accounts, or assets. Aakhripal solves this before it happens, giving individuals a guided, secure digital companion for end-of-life planning built specifically for the Indian market.

**What was built:**
- Guided planning dashboards for contacts, assets, digital accounts, liabilities, and final wishes
- Aadhaar identity verification workflow with admin review, approval controls, and compliance audit trail
- Full Razorpay payment lifecycle: order creation, coupon validation, signature verification, webhook processing, audit-grade payment record storage
- Encrypted Firestore data isolation per user with production-grade Firebase security rules
- Nine-module admin portal: bookings, payments, coupons, users, death reports, notifications, FAQs, blog publishing, rewards
- Real-time notification and email engine: welcome sequences, payment confirmations, death report alerts
- 50+ curated editorial articles with batch import tooling and CMS-backed publishing
- Bilingual interface with Indian cultural design sensitivity
- Offline planning summary export via html2canvas and jsPDF
- 12+ Firebase Cloud Functions powering API endpoints with webhook processing

**Tech Stack:**
React 18 · Vite · Tailwind CSS · Firebase Auth · Firestore · Firebase Storage · Firebase Functions (Node.js 20) · Firebase Admin SDK · Razorpay · Framer Motion · Zod · html2canvas · jsPDF

**Outcome:**
Live SaaS at ₹5,100 one-time pricing — encrypted per-user data isolation, production Firebase security rules, complete Razorpay payment lifecycle, nine-module admin portal enabling full operational self-sufficiency.

---

## 10 — Lamsor Exports
**Filter Tags:** E-Commerce
**Badge:** Live
**Status:** Live
**Link:** lamsorexports.com
**Client:** Lamsor Exports, Jaipur (named)
**Industry:** B2B Export / International Trade

**Card Title:** Lamsor Exports — B2B International Trade Portal

**Short Description:**
A full-stack B2B digital commerce portal for a premium natural stone exporter — enabling international trade buyers to discover, filter, wishlist, and inquire around the clock. Next.js SSR for global search visibility.

**Full Description:**
Lamsor Exports was running its entire international sales process through WhatsApp messages and email PDFs. Global buyers had no way to independently discover, compare, or shortlist products without direct sales contact. This platform changed that — turning their catalogue into a self-service buying experience accessible to architects, developers, and trade buyers worldwide.

**What was built:**
- Searchable product catalogue with technical filters across material type, colour, finish, size, and application category
- Downloadable PDF catalogs for offline buyer review and architectural specification workflows
- Session-persistent guest wishlist letting buyers curate and revisit shortlisted products across sessions
- Advanced MongoDB search aggregation with relevance scoring for multi-criteria buyer search
- Cloudinary-powered automatic image optimization and AWS S3 media delivery for global loading speed
- Structured inquiry and lead capture with automated email routing to the sales team
- Next.js SSR architecture for strong organic visibility in international building materials search
- TypeScript-first full-stack codebase for long-term maintainability

**Tech Stack:**
Next.js 16 · React 19 · TypeScript · MongoDB · Tailwind CSS 4 · Cloudinary · AWS S3 SDK · Framer Motion · GSAP · React Three Fiber · TanStack Query · SWR · JWT · Nodemailer · Radix UI

**Outcome:**
Live and indexed in international search — replacing ad-hoc WhatsApp/email enquiries with a structured digital storefront and automated lead pipeline for global buyers.

---

## 11 — Pollstar
**Filter Tags:** E-Commerce
**Badge:** Live
**Status:** Live
**Link:** pollstar.com
**Industry:** Live Entertainment / Media

**Card Title:** Pollstar — Live Entertainment Industry Platform

**Short Description:**
Web platform development for Pollstar — the authoritative source for live entertainment industry data, concert tours, ticket information, and venue analytics serving the global music industry.

**Full Description:**
Pollstar is one of the most established names in the live entertainment industry — the go-to source for concert touring data, ticket sales intelligence, and venue information for artists, promoters, and industry professionals worldwide. Maitrii Infotech delivered web engineering for this internationally recognized platform.

**What was built:**
- Web platform development for a globally recognised live entertainment industry property
- High-performance frontend engineering built for a content-heavy, high-traffic international audience
- Production-standard delivery for an established US market platform

**Tech Stack:**
Web Development · Frontend Engineering · Performance Optimization · International Deployment

**Outcome:**
Web engineering delivered for a globally recognized live entertainment platform — demonstrating the team's capability to execute at an international production standard.

---

## 12 — Job Referral Marketplace
**Filter Tags:** HR Tech · Fintech & Payments · Own Products
**Badge:** Own Product
**Status:** Delivered
**Client:** Own product
**Industry:** Recruitment / Marketplace

**Card Title:** Job Referral Marketplace — Trust-Based Hiring with Built-In Escrow

**Short Description:**
A multi-sided marketplace connecting job seekers with employees at verified companies — with payment escrow, automated refund protection via BullMQ, real-time chat, and 3D immersive UI.

**Full Description:**
Warm-network referrals are one of the most effective hiring methods — but they're informal, untrackable, and impossible to monetize fairly. This platform turns the process into a structured, transparent marketplace where both parties are protected financially and every referral is tracked end to end.

**What was built:**
- Multi-role marketplace: job seekers, employee-referrers, and administrators with strict RBAC
- Verified-company directory with admin verification workflow establishing marketplace trust
- Internal wallet and transaction ledger with automated delayed-refund engine on Redis/BullMQ background job queue
- 53+ REST endpoints across independently deployable API and SPA codebases, 12 core data models
- Real-time per-request scoped chat and platform-wide notification system on Socket.IO
- Employee social-feed module with posts, follows, company updates, and user-reporting moderation
- Immersive frontend with Three.js / React Three Fiber 3D visuals and GSAP/Framer Motion animations

**Tech Stack:**
React 19 · TypeScript · Vite · Tailwind CSS · Three.js · React Three Fiber · GSAP · Framer Motion · Node.js · Express 5 · MongoDB · Redis · BullMQ · Socket.IO

**Outcome:**
Turned an informal, trust-dependent process into a structured marketplace with built-in financial protection and transparent referral tracking for all parties.

---

## 13 — Dr. Gunjan Mittal Clinic
**Filter Tags:** Healthcare
**Badge:** Delivered
**Status:** Delivered
**Client:** Dr. Gunjan Mittal, Gynaecologist — Agra (4.8★ Google) — named
**Industry:** Healthcare

**Card Title:** Dr. Gunjan Mittal Clinic — Digital Clinic Operations, Agra

**Short Description:**
A digital clinic and pharmacy management system for a gynaecology clinic in Agra — patient records, prescription management, batch-level pharmacy inventory, and multi-format PDF billing. Designed for the front-desk operator, not the doctor.

**Full Description:**
This clinic was coordinating patient intake, doctor consultations, medication dispensing, and billing largely on paper — slow, error-prone, and almost impossible to reconcile financially. The platform replaced all of it with a structured, auditable digital workflow that the receptionist, doctor, and pharmacy staff each use independently.

**What was built:**
- RBAC governing distinct workflows for admin, receptionist, doctor, and medical staff
- Patient registration with return-visit handling, deep queryable visit history, and document upload
- Doctor consultation form and prescription management workflow digitizing clinical notes
- Sophisticated inventory algorithms for batch-level stock deduction and session-driven return reconciliation
- Comprehensive billing and invoice generation with dynamic PDF export (jsPDF/html2canvas) for medical, reception, and pharmacy bills
- Consolidated bill reporting tracking daily fees and appointments across all service lines

**Tech Stack:**
React · TypeScript · Vite · Tailwind CSS · Material UI · Ant Design · Node.js · Express · MongoDB · jsPDF · html2canvas

**Outcome:**
Faster patient intake, accurate medication stock tracking, and consolidated billing across the facility — replacing entirely paper-based operations for a 4.8-star rated Agra clinic.

---

## 14 — PetalLoop
**Filter Tags:** E-Commerce · Fintech & Payments
**Badge:** Private Client
**Status:** Delivered
**Client:** Private (floral retail business)
**Industry:** Subscription Retail / E-Commerce

**Card Title:** PetalLoop — Subscription E-Commerce with Recurring Delivery

**Short Description:**
A floral subscription platform with wallet-based checkout, recurring delivery scheduling, automated route planning, and a full customer support ticket system — built on PostgreSQL with Razorpay integration.

**Full Description:**
A floral retail business wanted to move from one-off sales to a recurring subscription model — but had no infrastructure to manage customer wallets, delivery scheduling, route optimization, or ongoing support. PetalLoop replaced manual, ad-hoc order handling with a fully automated recurring delivery system.

**What was built:**
- Robust PostgreSQL schema using Prisma ORM with 20+ interrelated models across 13+ API route groups
- Recurring subscription creation, update, pause, cancel, and delivery scheduling flows
- Wallet top-up and Razorpay payment integration for friction-free checkout
- Customer address book with Google Maps-enabled delivery location handling for driver routing
- Support ticket system with customer-facing tracking and admin resolution workflow
- Comprehensive RBAC for admin/employee accounts across product, order, route, and support operations
- Automated cron-based processing for daily subscription activation and delivery route generation

**Tech Stack:**
React · TypeScript · Vite · Tailwind CSS · Redux Toolkit · Node.js · Express · Prisma ORM · PostgreSQL · Razorpay · Google Maps Platform

**Outcome:**
Replaced manual one-off order handling with an automated recurring revenue model — self-service customer management, automated delivery routing, and integrated support ticketing.

---

## 15 — Axis
**Filter Tags:** Mobile Apps
**Badge:** Private Client
**Status:** Delivered
**Client:** Private
**Industry:** Social / Dating / Consumer Tech

**Card Title:** Axis — Dating App with Proprietary Matching Algorithm

**Short Description:**
A mobile dating application built around a proprietary compatibility matching algorithm — moving beyond swipe-based mechanics to deeper, intent-driven connections.

**Full Description:**
Most dating apps use surface-level swiping mechanics that optimize for engagement over genuine connection. Axis was built for a client who wanted a fundamentally different approach — a matching algorithm that goes deeper than photos and location, surfacing compatibility based on structured intent signals.

**What was built:**
- Mobile dating app (iOS & Android) with custom matching algorithm at its core
- User profile system with structured compatibility signals beyond standard photo/bio
- Proprietary matching engine designed to surface higher-intent connections
- Real-time chat and notification system
- Subscription and in-app purchase flows for premium features
- Admin panel for user moderation, reporting, and platform management

**Tech Stack:**
React Native · Node.js · MongoDB · Real-Time Messaging · Matching Algorithm · AWS · Firebase

**Outcome:**
A dating platform differentiated by its matching logic — built for a client seeking genuine connection mechanics over engagement-optimized swiping.

---

# TIER 3 — SUPPORTING RANGE
### Row 4 & 5 on portfolio page

---

## 16 — Garden Genie Shopify Store
**Filter Tags:** E-Commerce
**Badge:** Live
**Status:** Live
**Link:** gardengenie.in
**Client:** Hydro Farm Technologies (same as Genie AI)
**Industry:** D2C Retail / AgriTech

**Card Title:** Garden Genie — D2C Shopify Store on 6 Major Platforms

**Short Description:**
A Shopify e-commerce store for Garden Genie — live on Amazon, Flipkart, Zepto, Swiggy Instamart, BigBasket, and DMart Ready simultaneously.

**What was built:**
- Custom Shopify store with product catalogue, category navigation, and solution-based product discovery
- Multi-platform integration across 6 major Indian retail channels
- Connected to the Genie AI mobile app ecosystem (same client)

**Tech Stack:**
Shopify · D2C E-Commerce · Multi-Platform Integration

**Outcome:**
Live on 6 major Indian retail platforms simultaneously — Zepto, Swiggy, BigBasket, DMart, Amazon, and Flipkart.

---

## 17 — BiteRun
**Filter Tags:** Logistics & Operations · Mobile Apps
**Badge:** Private Client
**Status:** Delivered
**Client:** Private (food delivery operator)
**Industry:** Food & Beverage / Delivery

**Card Title:** BiteRun — End-to-End Food Delivery Platform

**Short Description:**
A full food delivery platform with real-time order tracking, restaurant management dashboard, and delivery partner coordination — across customer, restaurant, and driver interfaces.

**What was built:**
- Customer-facing ordering interface with live order status tracking
- Restaurant dashboard for order management and menu control
- Delivery partner assignment and live location tracking
- Order lifecycle management from placement through delivery confirmation
- Admin panel for platform oversight and operations management

**Tech Stack:**
React · Node.js · MongoDB · Real-Time Tracking · Google Maps · Firebase

**Outcome:**
End-to-end food delivery operation — real-time visibility across customers, restaurants, and delivery partners from a single platform.

---

## 18 — Lead Generation System
**Filter Tags:** AI & Machine Learning
**Badge:** Internal Tool
**Status:** Live — Used Internally
**Client:** Maitrii Infotech (internal)
**Industry:** Sales Automation

**Card Title:** Lead Generation System — Maitrii's Own Sales Pipeline Tool

**Short Description:**
An internal outreach and lead capture system built by Maitrii for its own business development — automating prospect discovery, enrichment, and multi-touch email sequence management.

**What was built:**
- Automated lead discovery and enrichment pipeline
- Outreach sequence management for multi-touch email campaigns
- Lead tracking and pipeline visibility dashboard
- Built, used, and maintained by the same team

**Tech Stack:**
Node.js · React · MongoDB · Email Automation · Sales Pipeline

**Outcome:**
Powers Maitrii Infotech's own business development operations — built in-house and used in production daily.

---

## 19 — Invoicing System
**Filter Tags:** Fintech & Payments
**Badge:** Delivered
**Status:** Delivered
**Industry:** SMB / Business Operations

**Card Title:** Invoicing System — Digital Billing and Payment Tracking

**Short Description:**
A digital invoicing platform replacing manual invoice creation with structured, trackable, exportable billing workflows for a growing business.

**What was built:**
- Invoice creation and management with line items, tax computation, and PDF export
- Client and product catalogue management
- Payment tracking and outstanding balance visibility
- Role-based access for billing staff and administrators

**Tech Stack:**
React · Node.js · MongoDB · PDF Generation · RBAC

**Outcome:**
Structured digital billing with tracked payment status and exportable records — replacing manual invoice creation entirely.

---

## 20 — The Way Advisor
**Filter Tags:** Fintech & Payments
**Badge:** Design Delivered ← use Option A badge
**Status:** Design complete — not yet live
**Industry:** Financial Advisory

**Card Title:** The Way Advisor — Financial Advisory Platform (Design Delivered)

**Short Description:**
A clean, professional digital platform for a financial advisory firm — designed and delivered, awaiting client go-live.

**What was built:**
- Corporate website designed for a financial advisory business
- Service pages, advisor profiles, and client inquiry system
- Designed for trust and authority with financial services clientele

**Tech Stack:**
Next.js · TypeScript · Tailwind CSS · Framer Motion

**Outcome:**
Design and development complete — production-ready, awaiting client launch.

---

## 21 — ANJ Enterprises
**Filter Tags:** E-Commerce
**Badge:** Design Delivered ← use Option A badge
**Status:** Design complete — not yet live
**Client:** Garvit Kabra (named — testimonial on website)
**Industry:** Interior Design / Architecture

**Card Title:** ANJ Enterprises — Interior Design Studio Platform (Design Delivered)

**Short Description:**
A premium digital presence for an interior design and architecture studio — portfolio showcase, project galleries, and client inquiry capture. Design delivered, awaiting launch.

**What was built:**
- Premium corporate website with portfolio gallery and project showcases
- Responsive mobile-first design matching the studio's creative positioning
- Contact and inquiry capture system for client lead generation

**Tech Stack:**
React · Next.js · Tailwind CSS · Framer Motion

**Outcome:**
Design and development complete — production-ready, awaiting client launch.

---

# HPCL — TEAM CAPABILITY (Not Portfolio — Goes on Services/About Page)

Add this line under Services → AI & Machine Learning, or About → Team Expertise:

> "Our ML engineering team brings prior delivery experience in computer vision systems
> for industrial automation, including AI-driven vehicle detection pipelines built for
> petroleum operations using YOLOv5, YOLOv7, and ROS."

---

# SUMMARY TABLE

| # | Project | Category | Status | Link |
|---|---------|----------|--------|------|
| 01 | FundFlick | Fintech · Own Product | Live | fundflick.in |
| 02 | Genie AI | AI · Mobile | Live | Play Store |
| 03 | Chronicle | Mobile | Live | App Store + Play Store |
| 04 | WhatsApp AI Platform | AI | Delivered | Private |
| 05 | Fleet & Logistics TMS | Logistics | Live | Private |
| 06 | HRMS & Payroll | HR Tech · AI | Live | Internal |
| 07 | SparkServe DMS | Operations | Delivered | Named client |
| 08 | Campaign Portal | Automation | Delivered | Private |
| 09 | Aakhripal | LegalTech | Live | aakhripal.com |
| 10 | Lamsor Exports | B2B Export | Live | lamsorexports.com |
| 11 | Pollstar | Entertainment | Live | pollstar.com |
| 12 | Job Referral Marketplace | HR Tech · Fintech | Delivered | Own product |
| 13 | Dr. Gunjan Mittal Clinic | Healthcare | Delivered | Named client |
| 14 | PetalLoop | E-Commerce | Delivered | Private |
| 15 | Axis | Mobile · Social | Delivered | Private |
| 16 | Garden Genie Shopify | E-Commerce | Live | gardengenie.in |
| 17 | BiteRun | Delivery | Delivered | Private |
| 18 | Lead Generation System | Automation | Live | Internal |
| 19 | Invoicing System | Fintech | Delivered | — |
| 20 | The Way Advisor | Fintech | Design Delivered | — |
| 21 | ANJ Enterprises | Design | Design Delivered | — |

---

*Maitrii Infotech Portfolio — FINAL VERSION — July 2026*
*21 Projects · Confidential — for internal website development use only*
