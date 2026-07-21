import type { Metadata } from "next";
import ClinicNavbar from "./ClinicNavbar";
import ClinicExperience from "./ClinicExperience";
import "./clinic.css";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

const TITLE = "Clinic Management System | Maitrii Infotech";
const DESCRIPTION =
  "A doctor, appointment, and patient management platform built to keep clinics and multi-branch practices running smoothly.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/product/clinic" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/product/clinic`,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/maitrii-infotech-logo.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ClinicPage() {
  return (
    <div className="page cl-scope">
      <ClinicNavbar />
      <ClinicExperience />
    </div>
  );
}
