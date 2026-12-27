"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "../ui/button";
import { config } from "@/data/config";

const EXPLORED_AREAS = [
  "Desktop apps",
  "Android",
  "Web",
  "Databases",
  "Interface design",
  "AI-assisted development",
];

const ABOUT_PARAGRAPHS = [
  "I see development as a combination of logic, creativity, experimentation and problem-solving.",
  "My journey into technology has been driven largely by curiosity. I enjoy understanding how applications work, exploring how different technologies connect and figuring out how an idea can become something people can actually use.",
  "Rather than limiting myself to one particular area, I've explored several sides of development: desktop applications, Android development, web technologies, database systems, interface design and AI-assisted product development.",
  "I've worked on projects ranging from an offline restaurant management system to an educational question-generation platform and experimental fashion technology.",
  "I'm particularly interested in the space where engineering meets design: applications that are not only functional but also intuitive, visually thoughtful and enjoyable to use.",
  "I don't consider learning a finished process. Every project gives me another opportunity to discover something new, understand a problem more deeply and improve the way I build.",
];

const AboutSection = () => {
  return (
    <SectionWrapper
      id="about"
      className="relative flex flex-col items-center justify-center min-h-[70vh] py-20 bg-background/75 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto relative z-10">
        <SectionHeader
          id="about"
          title="About"
          desc="Who I am and how I build."
          className="static mb-10 mt-0"
        />

        <Card className="bg-card/85 backdrop-blur-md border-border">
          <CardContent className="p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {config.author}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {config.tagline}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-mono">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{config.location}</span>
              </div>
            </div>

            <div className="space-y-4 text-base text-foreground/90 leading-relaxed">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                What I&apos;ve explored
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {EXPLORED_AREAS.map((area) => (
                  <div
                    key={area}
                    className="rounded-lg border border-border/70 bg-secondary/40 px-3 py-2.5 text-sm font-medium text-foreground"
                  >
                    {area}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href={`mailto:${config.email}`}>
                <Button variant="default" size="sm" className="gap-2">
                  <Mail className="w-4 h-4" />
                  {config.email}
                </Button>
              </a>
              <Link href={config.social.github} target="_blank">
                <Button variant="outline" size="sm">
                  GitHub
                </Button>
              </Link>
              <Link href={config.social.instagram} target="_blank">
                <Button variant="outline" size="sm">
                  Instagram
                </Button>
              </Link>
              <Link href={config.social.twitter} target="_blank">
                <Button variant="outline" size="sm">
                  X
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
