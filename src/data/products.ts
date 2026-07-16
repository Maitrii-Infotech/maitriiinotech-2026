// Our Products — FUNDFLICK content ported from maitriiinfotech.com/products;
// Clinic and Fleet & Logistics authored to match the same product-page shape.
import type { LucideIcon } from "lucide-react";
import {
  Wallet,
  TrendingUp,
  Shield,
  Users,
  CreditCard,
  BarChart3,
  CalendarCheck,
  ClipboardList,
  Stethoscope,
  HeartPulse,
  FileLock2,
  Building2,
  MapPin,
  Route,
  Truck,
  Fuel,
  PackageCheck,
  Radar,
} from "lucide-react";

export type ProductFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ProductMedia =
  | { type: "video"; src: string }
  | { type: "image"; src: string; alt: string };

export type Product = {
  slug: string;
  icon: LucideIcon;
  name: string;
  badge: string;
  heroDescription: string;
  summary: string;
  tags: string[];
  features: ProductFeature[];
  media?: ProductMedia;
  externalUrl?: string;
  externalLabel?: string;
  ctaTitle: string;
  ctaDescription: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "fundflick",
    icon: Wallet,
    name: "FUNDFLICK",
    badge: "Our Products",
    heroDescription:
      "The next-generation financial management platform designed to revolutionize how businesses handle their funds.",
    summary:
      "A comprehensive financial management solution that empowers businesses to take control of their finances. From smart fund allocation to real-time analytics, FUNDFLICK provides everything you need to make informed financial decisions.",
    tags: ["Fintech", "SaaS", "Enterprise Ready"],
    media: { type: "video", src: "/products/fundflick.mp4" },
    externalUrl: "https://fundflick.in/",
    externalLabel: "Visit FUNDFLICK",
    ctaTitle: "Ready to Transform Your Finances?",
    ctaDescription:
      "Join businesses worldwide who trust FUNDFLICK to manage their financial operations efficiently.",
    features: [
      {
        icon: Wallet,
        title: "Smart Fund Management",
        description:
          "Intelligent algorithms to optimize your fund allocation and maximize returns.",
      },
      {
        icon: TrendingUp,
        title: "Real-Time Analytics",
        description:
          "Live dashboards with comprehensive insights into your financial performance.",
      },
      {
        icon: Shield,
        title: "Bank-Grade Security",
        description:
          "Enterprise-level encryption and multi-factor authentication to protect your assets.",
      },
      {
        icon: Users,
        title: "Multi-User Access",
        description:
          "Collaborate with team members with role-based permissions and audit trails.",
      },
      {
        icon: CreditCard,
        title: "Seamless Transactions",
        description:
          "Fast and secure payment processing with multiple gateway integrations.",
      },
      {
        icon: BarChart3,
        title: "Advanced Reporting",
        description:
          "Generate detailed reports with customizable filters and export options.",
      },
    ],
  },
  {
    slug: "clinic",
    icon: Stethoscope,
    name: "Clinic Management System",
    badge: "Healthcare Software",
    heroDescription:
      "A doctor, appointment, and patient management platform built to keep clinics running smoothly, from the front desk to the doctor's cabin.",
    summary:
      "An all-in-one clinic management system that streamlines patient records, appointment scheduling, and doctor workflows. Built for single clinics and multi-branch practices alike, it cuts down paperwork and front-desk chaos so your team can focus on patient care.",
    tags: ["Healthcare", "SaaS", "Multi-Clinic"],
    media: { type: "image", src: "/products/clinic.jpg", alt: "Clinic Management System" },
    ctaTitle: "Ready to Modernize Your Clinic?",
    ctaDescription:
      "Join clinics that trust our platform to run appointments, records, and billing without the paperwork.",
    features: [
      {
        icon: CalendarCheck,
        title: "Appointment Scheduling",
        description:
          "Book, reschedule, and manage patient appointments with automated reminders.",
      },
      {
        icon: ClipboardList,
        title: "Patient Records",
        description:
          "Centralized digital records with fast search across visit and treatment history.",
      },
      {
        icon: Stethoscope,
        title: "Doctor Management",
        description:
          "Manage doctor schedules, availability, and consultation queues in one place.",
      },
      {
        icon: HeartPulse,
        title: "Treatment History",
        description:
          "Track prescriptions, diagnoses, and follow-ups across every patient visit.",
      },
      {
        icon: FileLock2,
        title: "Secure Health Data",
        description:
          "Role-based access and encryption keep sensitive patient data protected.",
      },
      {
        icon: Building2,
        title: "Multi-Clinic Support",
        description:
          "Run multiple branches from a single dashboard with centralized reporting.",
      },
    ],
  },
  {
    slug: "fleet-logistics",
    icon: Truck,
    name: "Fleet & Logistics",
    badge: "Logistics Software",
    heroDescription:
      "Real-time fleet intelligence for businesses that move goods and people — track, route, and manage your entire fleet from one dashboard.",
    summary:
      "A fleet and logistics management platform built for dispatchers and fleet owners who need visibility without the guesswork. Live GPS tracking, route optimization, and maintenance alerts keep vehicles moving and costs down.",
    tags: ["Logistics", "SaaS", "Real-Time Tracking"],
    media: { type: "video", src: "/video/truckhero.mp4" },
    ctaTitle: "Ready to Take Control of Your Fleet?",
    ctaDescription:
      "Join fleet operators who trust our platform for real-time tracking, routing, and maintenance management.",
    features: [
      {
        icon: MapPin,
        title: "Live GPS Tracking",
        description:
          "Monitor every vehicle's real-time location and status on one live map.",
      },
      {
        icon: Route,
        title: "Route Optimization",
        description:
          "Cut fuel costs and delivery times with automatically optimized routes.",
      },
      {
        icon: Truck,
        title: "Fleet Management",
        description:
          "Manage vehicles, drivers, and assignments across your entire fleet.",
      },
      {
        icon: Fuel,
        title: "Fuel & Maintenance Tracking",
        description:
          "Log fuel usage and get ahead of servicing with automated maintenance alerts.",
      },
      {
        icon: PackageCheck,
        title: "Delivery Management",
        description:
          "Track deliveries end-to-end with proof-of-delivery and status updates.",
      },
      {
        icon: Radar,
        title: "Driver Monitoring",
        description:
          "Keep tabs on driver behavior, trip history, and performance metrics.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
