import React from 'react';
import { FileText, Github, Linkedin, GraduationCap, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionShell } from '@/components/layout/SectionShell';
import { ButtonLink } from '@/components/common/Button';
import { CredentialsSection } from '@/components/showcase/credentials';
import { EduSchedulerWidget } from '@/components/showcase/eduscheduler';
import { TVEmulatorWidget } from '@/components/showcase/tv-emulator';
import { ContactSection } from '@/components/layout/Contact';
import { ExperienceSection } from '@/components/experience/ExperienceSection';
import { SkillsSection } from '@/components/skills/SkillsSection';

export const App: React.FC = () => {
  const githubUrl = 'https://github.com/MilosPetrovic-programmer';
  const linkedinUrl = 'https://www.linkedin.com/in/milos-petrovic-programmer/';

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/60 py-20 sm:py-28 bg-gradient-to-b from-background via-surface/40 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-primary/10 text-primary border border-primary/20 mb-6">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Master&apos;s Graduate</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-[1.08]">
                Miloš Petrović
              </h1>

              <p className="mt-3 text-xl sm:text-2xl font-semibold text-primary/90">
                Junior Frontend Developer | React, TypeScript &amp; Smart TV
              </p>

              <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                Frontend developer with internship experience at Shindiri Studio. I&apos;ve worked
                with React, TypeScript, and SolidJS on web interfaces, and LightningJS and related
                technologies on Smart TV applications. My master&apos;s project was a classroom
                reservation web application.
              </p>

              <p className="mt-3 text-sm font-medium text-foreground">
                Looking for Junior Frontend Developer / Junior Web Developer opportunities.
              </p>

              {/* Direct Action Buttons: CV, GitHub, LinkedIn */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink
                  href="/Milos_Petrovic_CV.pdf"
                  download="Milos_Petrovic_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  className="gap-2 shadow-md"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </ButtonLink>

                <ButtonLink
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </ButtonLink>

                <ButtonLink
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <Linkedin className="w-4 h-4 text-blue-500" aria-hidden="true" />
                  <span>LinkedIn</span>
                </ButtonLink>

                <ButtonLink
                  href="#credentials"
                  variant="ghost"
                  size="lg"
                  className="gap-1.5 text-xs text-muted-foreground"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                  <span>View Credentials &amp; Showcases ↓</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <SectionShell
          id="experience"
          badge="Professional Experience"
          title="Experience"
        >
          <ExperienceSection />
        </SectionShell>

        <SectionShell
          id="skills"
          badge="Technologies"
          title="Technical Skills"
        >
          <SkillsSection />
        </SectionShell>

        {/* Credentials & Proof Section */}
        <SectionShell
          id="credentials"
          badge="Supporting Documents"
          title="Academic &amp; Professional Credentials"
          subtitle="My completed master's thesis and a recommendation letter from my internship."
        >
          <CredentialsSection />
        </SectionShell>

        {/* Showcase 1: EduScheduler master's project and portfolio demo */}
        <SectionShell
          id="eduscheduler"
          badge="Completed Master's Project"
          title="EduScheduler: Classroom Reservations & Scheduling"
          subtitle="My completed master's project is a classroom-reservation and scheduling web application with a React 19/TypeScript frontend, PHP 8.2 backend, and MariaDB 10.4 database. It supports classroom selection, timetable viewing, reservation management, and administrative functions. The separate portfolio demo below uses in-memory sample data and is not connected to the original backend or database."
        >
          <EduSchedulerWidget />
        </SectionShell>

        {/* Showcase 2: React-based Smart TV navigation demo */}
        <SectionShell
          id="tv-emulator"
          badge="React Interactive Demo"
          title="Smart TV Navigation Demo — React"
          subtitle="This React demo illustrates TV-style spatial navigation, virtual focus, D-pad and keyboard input, screen navigation, and an auto-scrolling movie carousel. My professional experience with LightningJS 2/3, Blits, and SolidJS comes from my Shindiri Studio internship; the demo itself uses React and does not run on TV hardware."
        >
          <TVEmulatorWidget />
        </SectionShell>

        {/* Contact Section */}
        <SectionShell
          id="contact"
          badge="Get in Touch"
          title="Direct Contact &amp; Opportunities"
          subtitle="Get in touch about Junior Frontend Developer or Junior Web Developer opportunities."
        >
          <ContactSection />
        </SectionShell>
      </main>

      <Footer />
    </div>
  );
};
