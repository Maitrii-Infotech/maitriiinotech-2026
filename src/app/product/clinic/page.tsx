import type { Metadata } from "next";
import ClinicNavbar from "./ClinicNavbar";
import ClinicExperience from "./ClinicExperience";
import "./clinic.css";

export const metadata: Metadata = {
  title: "Clinic Management System | Maitrii Infotech",
  description:
    "A doctor, appointment, and patient management platform built to keep clinics and multi-branch practices running smoothly.",
  alternates: { canonical: "/product/clinic" },
};

export default function ClinicPage() {
  return (
    <div className="page cl-scope">
      <ClinicNavbar />
      <ClinicExperience />
    </div>
  );
}
