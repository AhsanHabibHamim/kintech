"use client";

import Image from "next/image";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/container";
import { teamMembers } from "@/lib/site-data";
import { Link } from "@/i18n/navigation";

type MemberCardProps = {
  member: (typeof teamMembers)[number];
  index: number;
};

type MemberPopupProps = {
  member: (typeof teamMembers)[number];
  isOpen: boolean;
  onClose: () => void;
};

type MemberDetailModalProps = {
  member: (typeof teamMembers)[number];
  isOpen: boolean;
  onClose: () => void;
};

function MemberPopup({ member, isOpen, onClose }: MemberPopupProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.8, y: 40 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 0.8, y: 40 }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[200] flex items-end justify-center pb-20 sm:pb-24 lg:pb-32"
        >
          <m.div
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
            aria-hidden="true"
          />
          <m.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 40 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 40 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-4 sm:mx-6 lg:mx-8 w-full max-w-lg bg-background border border-border/60 rounded-2xl shadow-[0_40px_120px_rgba(0,0,0,0.35)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-accent/20 to-transparent opacity-50" />
            <div className="relative z-10 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                <div className="shrink-0 relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={120}
                    height={120}
                    className="size-40 rounded-xl object-cover border-4 border-accent shadow-[0_0_40px_rgba(198,255,61,0.4)]"
                    priority
                  />
                  <div className="absolute -bottom-3 -right-3 bg-accent rounded-full p-1.5 flex items-center justify-center shadow-lg">
                    <span className="text-[10px] font-bold text-background uppercase tracking-wider">
                      Expert
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl sm:text-3xl text-foreground tracking-tight mb-2">
                    {member.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 font-sans text-xs sm:text-sm font-medium text-accent uppercase tracking-wider"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p className="font-sans text-sm sm:text-base leading-relaxed text-muted mb-6">
                    {member.shortBio}
                  </p>
                  <Link
                    href={member.portfolioUrl ?? "/portfolio"}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-sans font-semibold text-background transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(198,255,61,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    View Portfolio →
                  </Link>
                </div>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

function MemberDetailModal({
  member,
  isOpen,
  onClose,
}: MemberDetailModalProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <m.div
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.9, y: 20 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-full max-w-2xl bg-background border border-border/60 rounded-2xl shadow-[0_40px_120px_rgba(0,0,0,0.4)] overflow-hidden"
          >
            <m.button
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full border border-border bg-background/90 flex items-center justify-center text-ink hover:bg-accent hover:text-background transition-colors"
              aria-label="Close"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </m.button>
            <div className="relative z-10 p-8 sm:p-10">
              <div className="flex flex-col sm:flex-row gap-8">
                <div className="shrink-0 relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={160}
                    height={160}
                    className="size-64 rounded-2xl object-cover border-4 border-accent shadow-[0_0_50px_rgba(198,255,61,0.3)]"
                    priority
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 font-sans text-xs font-semibold text-accent uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      Available
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl text-foreground tracking-tight mb-4">
                    {member.name}
                  </h2>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 rounded-lg border border-accent/20 bg-accent/5 font-sans text-sm font-medium text-accent uppercase tracking-wider shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p className="font-sans text-sm sm:text-base leading-relaxed text-muted mb-8">
                    {member.shortBio}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href={member.portfolioUrl ?? "/portfolio"}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-3.5 font-sans font-bold text-background transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(198,255,61,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      View Portfolio
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function MemberCard({ member, index }: MemberCardProps) {
  const reduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 30 });
  const springY = useSpring(y, { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || reduceMotion) return;
    const rect = imageRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / 30);
    y.set((e.clientY - centerY) / 30);
  };

  return (
    <>
      <m.div
        ref={imageRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerMove={handleMouseMove}
        whileHover={{
          scale: 1.05,
          rotate: reduceMotion ? 0 : -2,
          transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
        }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "relative group cursor-pointer",
          isHovered
            ? "shadow-[0_0_50px_rgba(198,255,61,0.3)] border-accent/50"
            : "border-transparent",
        )}
      >
        <m.div
          style={{ x: springX, y: springY }}
          className="relative shrink-0"
        >
          <Image
            src={member.image}
            alt={member.name}
            width={96}
            height={96}
            priority={index === 0}
            className="size-24 lg:size-32 rounded-2xl object-cover border-4 border-border/50 transition-all duration-500 group-hover:border-accent group-hover:scale-110"
          />
          <div
            className={cn(
              "absolute inset-0 rounded-2xl border-2 transition-all duration-500 opacity-0 group-hover:opacity-100",
              isHovered
                ? "bg-gradient-to-tr from-accent/40 to-transparent shadow-[0_0_40px_rgba(198,255,61,0.4)]"
                : "",
            )}
          />
        </m.div>
        <div
          className={cn(
            "absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 translate-y-4 transition-all duration-300",
            isHovered ? "opacity-100 translate-y-0" : "",
            "pointer-events-none",
          )}
        >
          {member.expertise.map((skill, i) => (
            <m.span
              key={skill}
              initial={{ opacity: 0, y: 10 }}
              animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{
                duration: 0.2,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="px-4 py-2 rounded-lg border border-accent/50 bg-accent/5 font-sans text-xs font-semibold text-accent uppercase tracking-wider shadow-[0_10px_30px_rgba(198,255,61,0.2)]"
            >
              {skill}
            </m.span>
          ))}
        </div>
        <div
          className={cn(
            "absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 opacity-0 translate-y-4 transition-all duration-300",
            isHovered ? "opacity-100 translate-y-0" : "",
          )}
        >
          <m.button
            onClick={(e) => {
              e.stopPropagation();
              setIsPopupOpen(true);
            }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 rounded-lg border border-accent/40 bg-background/90 backdrop-blur px-5 py-2.5 font-sans text-xs font-semibold text-accent hover:bg-accent hover:text-background transition-all shadow-lg"
          >
            <span className="text-[10px]">View Work</span>
            <span aria-hidden="true">→</span>
          </m.button>
          <m.button
            onClick={(e) => {
              e.stopPropagation();
              setIsModalOpen(true);
            }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 rounded-lg border border-accent/40 bg-background/90 backdrop-blur px-5 py-2.5 font-sans text-xs font-semibold text-accent hover:bg-accent hover:text-background transition-all shadow-lg"
          >
            <span className="text-[10px]">Profile</span>
            <span aria-hidden="true">↗</span>
          </m.button>
        </div>
      </m.div>

      <MemberPopup
        member={member}
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />

      <MemberDetailModal
        member={member}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

export function OurTeamMembers() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const sectionX = useMotionValue(0);
  const sectionY = useMotionValue(0);
  const springSectionX = useSpring(sectionX, { stiffness: 150, damping: 25 });
  const springSectionY = useSpring(sectionY, { stiffness: 150, damping: 25 });

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return;
    const handleMove = (e: MouseEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      sectionX.set(((e.clientX - centerX) / rect.width) * 20);
      sectionY.set(((e.clientY - centerY) / rect.height) * 20);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduceMotion, sectionX, sectionY]);

  return (
    <section
      id="our-team-members"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-light py-section sm:py-section"
      style={
        reduceMotion
          ? undefined
          : {
              transform: `translate(${springSectionX}px, ${springSectionY}px)`,
              transition: "transform 0.1s ease-out",
            }
      }
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[100px] opacity-0 sm:opacity-60" />
        <div className="absolute -bottom-40 right-1/2 translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[80px] opacity-0 sm:opacity-40" />
      </div>

      <Container>
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-0">
          <div className="text-center mb-16 sm:mb-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 font-sans text-xs sm:text-sm font-semibold text-accent uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Meet Our Team
            </span>
            <h2 className="font-display text-[clamp(2.5rem,9vw,5rem)] text-ink font-bold leading-none tracking-tight mb-6 sm:mb-8">
              Our Team Members
            </h2>
            <p className="max-w-xl mx-auto font-sans text-base leading-7 text-muted">
              Expert creators, builders, and strategists who turn ideas into
              real digital products.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {teamMembers.map((member, index) => (
              <m.div
                key={member.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: reduceMotion ? 0 : 0.6,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="flex flex-col items-center">
                  <MemberCard member={member} index={index} />
                </div>
                <div className="mt-6 flex flex-col items-center gap-2">
                  <h3 className="font-display text-lg sm:text-xl text-foreground tracking-tight">
                    {member.name}
                  </h3>
                  <div className="flex flex-wrap justify-center gap-1">
                    {member.expertise.slice(0, 2).map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full border border-border/50 bg-background font-sans text-xs text-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={member.portfolioUrl ?? "/portfolio"}
                    className={cn(
                      "mt-4 inline-flex items-center gap-1.5 rounded-lg border border-border px-5 py-2.5 font-sans text-sm font-medium text-foreground transition-all",
                      "hover:border-accent hover:text-accent hover:shadow-[0_0_20px_rgba(198,255,61,0.2)]",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    )}
                  >
                    Portfolio →
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </m.div>
            ))}
          </div>

          <div className="mt-20 sm:mt-24 flex justify-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 rounded-full border-2 border-accent bg-accent px-8 py-4 font-display font-bold text-background hover:bg-background hover:text-accent transition-all hover:shadow-[0_0_40px_rgba(198,255,61,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Explore All Work →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
