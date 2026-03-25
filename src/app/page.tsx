import { AboutSection } from "@/components/home/about/about-section";
import { ContactSection } from "@/components/home/contact/contact-section";
import { ExperienceSection } from "@/components/home/experience/experience-section";
import { HomeFooter } from "@/components/home/home-footer";
import { HeroSection } from "@/components/home/hero/hero-section";
import { HomeHeader } from "@/components/home/navigation/home-header";
import { ProjectsSection } from "@/components/home/projects/projects-section";
import { SkillsSection } from "@/components/home/skills/skills-section";
import { getPortfolioSnapshot } from "@/services/portfolio.service";

export const revalidate = 3600;

export default async function HomePage() {
  const snapshot = await getPortfolioSnapshot();

  return (
    <>
      <HomeHeader items={snapshot.navigation} />
      <main>
        <HeroSection hero={snapshot.hero} />
        <AboutSection about={snapshot.about} />
        <SkillsSection skills={snapshot.skills} />
        <ProjectsSection projects={snapshot.projects} />
        <ExperienceSection experience={snapshot.experience} />
        <ContactSection contact={snapshot.contact} />
      </main>
      <HomeFooter footer={snapshot.footer} />
    </>
  );
}
