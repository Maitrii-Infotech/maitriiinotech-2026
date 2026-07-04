import type { Metadata } from "next";
import TeamHero from "@/components/TeamHero";
import TeamRoster from "@/components/TeamRoster";
import TeamStats from "@/components/TeamStats";

export const metadata: Metadata = {
  title: "Our Team | Maitrii Infotech",
  description:
    "Meet the people behind Maitrii Infotech — designers, engineers, and strategists shipping real work for real clients.",
};

export default function Team() {
  return (
    <div className="page team-page">
      <TeamHero />
      <TeamRoster />
      <TeamStats />
    </div>
  );
}
