import { AboutDossier } from "@/components/home/AboutDossier";
import { HeroProfile } from "@/components/home/HeroProfile";
import { SkillLevelSelect } from "@/components/home/SkillLevelSelect";
import { StatsAndSkills } from "@/components/home/StatsAndSkills";

export default function HomePage() {
  return (
    <div className="space-y-12 sm:space-y-14">
      <HeroProfile />
      <AboutDossier />
      <StatsAndSkills />
      <SkillLevelSelect />
    </div>
  );
}
