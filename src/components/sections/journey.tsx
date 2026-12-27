"use client";

import { JOURNEY, SkillNames, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const JourneySection = () => {
  return (
    <SectionWrapper
      id="journey"
      className="relative flex flex-col items-center justify-center min-h-[100vh] py-20 bg-background/75 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto relative z-10">
        <SectionHeader
          id="journey"
          title="Journey"
          desc="Projects I built and the problems they tackle."
          className="static mb-12 md:mb-16 mt-0"
        />

        <div className="flex flex-col gap-8 md:gap-10 relative">
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-border hidden md:block -translate-x-1/2" />

          {JOURNEY.map((item, index) => (
            <div key={item.id} className="relative">
              <JourneyCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const JourneyCard = ({
  item,
  index,
}: {
  item: (typeof JOURNEY)[0];
  index: number;
}) => {
  const { isLoading } = usePreloader();

  return (
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "group bg-card/80 backdrop-blur-sm text-card-foreground border-border",
          "hover:border-primary/20 transition-colors duration-300",
          "shadow-sm hover:shadow-md"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <CardTitle className="text-xl font-bold tracking-tight">
              {item.project}
            </CardTitle>
            <Badge variant="secondary" className="w-fit font-mono text-xs">
              {item.platform}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-base text-muted-foreground leading-relaxed">
            {item.problem}
          </p>

          {item.skills.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.skills.map((skillName) => {
                const skill = SKILLS[skillName as SkillNames];
                if (!skill) return null;
                return (
                  <Badge
                    key={skillName}
                    variant="outline"
                    className="gap-1.5 text-xs font-normal text-muted-foreground bg-secondary/30 border-transparent"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skill.icon}
                      alt=""
                      className={cn(
                        "w-3.5 h-3.5 object-contain grayscale opacity-60 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100",
                        skill.name === "lenis" && "bg-[#222222] rounded p-0.5"
                      )}
                    />
                    {skill.label}
                  </Badge>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default JourneySection;
