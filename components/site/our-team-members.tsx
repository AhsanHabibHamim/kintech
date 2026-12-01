"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/container";

export function OurTeamMembers() {
  const t = useTranslations("Common.team");
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(2);

  const members = [
    { name: t("members.sohan.name"), image: "/assets/people/sohan_mondal.png" },
    { name: t("members.khadija.name"), image: "/assets/people/khadiza.png" },
    { name: t("members.tarek.name"), image: "/assets/people/tarek.jpeg" },
    { name: t("members.tanjir.name"), image: "/assets/people/Tanjir_Hassan.jpeg" },
  ];

  const jobTitles = ["Web Developer", "UI/UX Designer", "Video Editor", "SEO Marketing"];

  const transitionClass = reduceMotion ? "duration-0" : "duration-300 ease-out";

  return (
    <section id="our-team-members" className="relative isolate overflow-hidden bg-light py-section text-ink sm:py-section">
      <Container>
        <div className="mx-auto max-w-272 px-6 lg:px-0">
          <h2 className="font-display text-[clamp(2.5rem,8vw,5rem)] text-ink font-bold leading-none tracking-tight mb-12 lg:mb-20">
            Our Team Members
          </h2>
          <div className="space-y-8 lg:space-y-16">
            {members.map((member, index) => (
              <div
                key={index}
                className="flex items-center gap-4 lg:gap-8"
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(2)}
                onTouchStart={() => setActive(index)}
              >
                <div className="relative shrink-0">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={64}
                    height={64}
                    className="size-14 lg:size-16 rounded-full object-cover border-2 border-border/40 transition-all duration-300 group-hover/avatar:border-accent"
                    priority={index === 0}
                  />
                </div>

                <div className="flex items-center gap-3 lg:gap-4">
                  <div
                    className={cn(
                      "name-box relative inline-flex items-center gap-2 px-3 py-1.5 w-40 h-12",
                      "border-2 border-border/50",
                      "transition-all duration-300",
                      "group-hover/name:border-accent/80",
                      active === index ? "border-accent shadow-[0_0_15px_rgba(198,255,61,0.2)]" : ""
                    )}
                  >
                    <span className="dot absolute -top-1 -left-1 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 group-hover/name:scale-125" />
                    <span className="dot absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 group-hover/name:scale-125" />
                    <span className="dot absolute -bottom-1 -left-1 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 group-hover/name:scale-125" />
                    <span className="dot absolute -bottom-1 -right-1 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 group-hover/name:scale-125" />
                    <span className="name font-medium text-ink tracking-tight text-sm lg:text-base">
                      {member.name}
                    </span>
                  </div>
                  <div className="flex-1 border-l border-border/30 pl-4 lg:pl-6">
                    <span
                      className={cn(
                        "font-display text-[clamp(1.75rem,5vw,3rem)] leading-none font-bold tracking-tight block",
                        transitionClass,
                        active === index ? "active-text" : "outline-text border-b-2 border-b-dotted border-ink/30 pb-0.5"
                      )}
                    >
                      {jobTitles[index]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
