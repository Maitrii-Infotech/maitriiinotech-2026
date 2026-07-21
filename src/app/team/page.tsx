import type { Metadata } from "next";
import TeamHero from "@/components/TeamHero";
import TeamRoster from "@/components/TeamRoster";
import TeamStats from "@/components/TeamStats";
import { LEADERSHIP_TEAM } from "@/data/about";
import { buildTeamJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Team | Maitrii Infotech",
  description:
    "Meet the people behind Maitrii Infotech — designers, engineers, and strategists shipping real work for real clients.",
  alternates: { canonical: "/team" },
};

export default function Team() {
  const teamJsonLd = buildTeamJsonLd(LEADERSHIP_TEAM);

  return (
    <div className="page team-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }}
      />
      <TeamHero />
      <TeamRoster />
      <TeamStats />
    </div>
  );
}
