import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { IndexPageConfig, IndexPageSection } from "@/hooks/useBackend";
import { useGetIndexPageConfig, useSchoolInfo } from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  GraduationCap,
  IndianRupee,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Social Media Icons (inline SVGs) ─────────────────────────────────────────────

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L8.084 4.126H6.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

interface SocialLink {
  key: string;
  url: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}

function getSocialLinks(school: {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
}): SocialLink[] {
  const links: SocialLink[] = [];
  if (school.facebook)
    links.push({
      key: "facebook",
      url: school.facebook,
      label: "Facebook",
      Icon: FacebookIcon,
    });
  if (school.twitter)
    links.push({
      key: "twitter",
      url: school.twitter,
      label: "Twitter",
      Icon: TwitterIcon,
    });
  if (school.instagram)
    links.push({
      key: "instagram",
      url: school.instagram,
      label: "Instagram",
      Icon: InstagramIcon,
    });
  if (school.linkedin)
    links.push({
      key: "linkedin",
      url: school.linkedin,
      label: "LinkedIn",
      Icon: LinkedInIcon,
    });
  if (school.youtube)
    links.push({
      key: "youtube",
      url: school.youtube,
      label: "YouTube",
      Icon: YouTubeIcon,
    });
  return links;
}

// ─── Icon map & built-in feature cards ──────────────────────────────────────────────

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Users,
  IndianRupee,
  ClipboardCheck,
  Award,
  MessageSquare,
  BookMarked,
  Phone,
  Mail,
};

const BUILTIN_FEATURES = [
  {
    icon: "GraduationCap",
    title: "Academics",
    desc: "Classes, subjects, syllabi, and timetables managed seamlessly.",
  },
  {
    icon: "Users",
    title: "Students",
    desc: "Complete student lifecycle from admission to alumni.",
  },
  {
    icon: "IndianRupee",
    title: "Fee Management",
    desc: "Automated fee collection with receipts, reminders, and reports.",
  },
  {
    icon: "ClipboardCheck",
    title: "Attendance",
    desc: "Multi-mode daily attendance tracking with analytics.",
  },
  {
    icon: "Award",
    title: "Examinations",
    desc: "Smart exam scheduling, results, and bulk printing.",
  },
];

// ─── Hero Image Slider ───────────────────────────────────────────────────────

interface HeroSliderProps {
  images: string[];
  textColor: string;
}

function HeroSlider({ images, textColor }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = images.length;

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + total) % total),
    [total],
  );
  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    intervalRef.current = setInterval(next, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, total, next]);

  if (total === 0) return null;

  const arrowStyle: React.CSSProperties = {
    color: textColor || "#ffffff",
    borderColor: `${textColor || "#ffffff"}40`,
    backgroundColor: `${textColor || "#ffffff"}15`,
  };

  return (
    <>
      {/* Slides */}
      {images.map((src, i) => (
        <div
          key={src + String(i)}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
          aria-hidden={i !== current}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${src})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/60 to-accent/30" />
        </div>
      ))}

      {/* Arrows */}
      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            style={arrowStyle}
            data-ocid="hero.slider.prev"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            style={arrowStyle}
            data-ocid="hero.slider.next"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {total > 1 && (
        <div
          className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
          data-ocid="hero.slider.dots"
        >
          {images.map((_, i) => (
            <button
              key={String(i)}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrent(i)}
              className="h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              style={{
                width: i === current ? "24px" : "8px",
                backgroundColor:
                  i === current
                    ? textColor || "#ffffff"
                    : `${textColor || "#ffffff"}55`,
              }}
              data-ocid={`hero.slider.dot.${i + 1}`}
            />
          ))}
        </div>
      )}

      {/* Pause/resume on hover — invisible overlay */}
      <div
        className="absolute inset-0 z-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-hidden
      />
    </>
  );
}

// ─── Section renderers ───────────────────────────────────────────────────────────────

function HeroSection({
  config,
  school,
}: {
  config: IndexPageConfig;
  school: { name: string; photoUrl?: string } | undefined;
}) {
  const sliderImages: string[] = (() => {
    if (config.heroImages && config.heroImages.length > 0)
      return config.heroImages;
    if (config.heroImageFileId) return [config.heroImageFileId];
    if (school?.photoUrl) return [school.photoUrl];
    return ["/assets/generated/school-hero.dim_1200x600.jpg"];
  })();
  const hasCustomBg = !!config.heroBgColor;
  const textColor = config.heroTextColor || "#ffffff";
  const sortedLinks = [...(config.customLinks ?? [])].sort(
    (a, b) => a.order - b.order,
  );
  return (
    <section
      className="relative min-h-[70vh] flex items-center overflow-hidden"
      style={hasCustomBg ? { backgroundColor: config.heroBgColor } : {}}
      data-ocid="hero.section"
    >
      {!hasCustomBg && <div className="absolute inset-0 bg-primary" />}
      <HeroSlider images={sliderImages} textColor={textColor} />
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
          style={{ color: textColor }}
        >
          <h1
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
            style={{ color: textColor }}
          >
            {config.heroTitle}
          </h1>
          <p
            className="mt-4 text-lg leading-relaxed"
            style={{ color: `${textColor}cc` }}
          >
            {config.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/login">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-lg"
                style={
                  config.ctaButtonColor
                    ? {
                        backgroundColor: config.ctaButtonColor,
                        color: "#fff",
                        borderColor: config.ctaButtonColor,
                      }
                    : {}
                }
                data-ocid="hero.login_button"
              >
                {config.ctaButtonText || "Login to Dashboard"}
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="backdrop-blur-sm"
              style={{
                borderColor: `${textColor}50`,
                color: textColor,
                backgroundColor: `${textColor}15`,
              }}
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="hero.about_button"
            >
              Learn More
            </Button>
            {sortedLinks.map((link, i) => (
              <a
                key={link.url + String(i)}
                href={link.url}
                target={link.isExternal ? "_blank" : undefined}
                rel={link.isExternal ? "noreferrer noopener" : undefined}
                data-ocid={`hero.custom_link.${i + 1}`}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm font-semibold"
                  style={{
                    borderColor: `${textColor}60`,
                    color: textColor,
                    backgroundColor: `${textColor}20`,
                  }}
                >
                  {link.label}
                  {link.isExternal && <ExternalLink className="ml-2 h-4 w-4" />}
                </Button>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection({
  section,
  config,
}: { section: IndexPageSection; config: IndexPageConfig }) {
  const style: React.CSSProperties = {};
  if (section.bgColor) style.backgroundColor = section.bgColor;
  if (section.textColor) style.color = section.textColor;
  const cards =
    config.featureCards && config.featureCards.length > 0
      ? config.featureCards.map((fc) => ({
          icon: ICON_MAP[fc.icon] ?? MessageSquare,
          title: fc.title,
          desc: fc.description,
        }))
      : BUILTIN_FEATURES.map((f) => ({
          icon: ICON_MAP[f.icon] ?? MessageSquare,
          title: f.title,
          desc: f.desc,
        }));
  return (
    <section
      className="py-20"
      style={Object.keys(style).length ? style : undefined}
      id="features"
      data-ocid="features.section"
    >
      <div className={!section.bgColor ? "bg-muted/30" : ""}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground">
              {section.title || "Complete School Management"}
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              {section.description}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {cards.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="card-module"
                  data-ocid={`features.item.${i + 1}`}
                >
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection({
  section,
  school,
}: {
  section: IndexPageSection;
  school:
    | {
        address?: string;
        phone?: string;
        email?: string;
        photoUrl?: string;
        facebook?: string;
        twitter?: string;
        instagram?: string;
        linkedin?: string;
        youtube?: string;
      }
    | undefined;
}) {
  const imgSrc =
    section.imageFileId ||
    school?.photoUrl ||
    "/assets/generated/school-hero.dim_1200x600.jpg";
  const style: React.CSSProperties = {};
  if (section.bgColor) style.backgroundColor = section.bgColor;
  const socialLinks = getSocialLinks(school ?? {});
  return (
    <section
      className="py-20"
      style={Object.keys(style).length ? style : undefined}
      id="about"
      data-ocid="about.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="badge-muted mb-4 inline-flex">About Us</span>
            <h2
              className="font-display text-3xl font-bold text-foreground mb-4"
              style={section.textColor ? { color: section.textColor } : {}}
            >
              {section.title || "Excellence in Education"}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {section.description}
            </p>
            <div className="space-y-3">
              {school?.address && (
                <div className="flex items-start gap-3">
                  <MapPin className="size-4 text-accent mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    {school.address}
                  </span>
                </div>
              )}
              {school?.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="size-4 text-accent shrink-0" />
                  <a
                    href={`tel:${school.phone}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {school.phone}
                  </a>
                </div>
              )}
              {school?.email && (
                <div className="flex items-center gap-3">
                  <Mail className="size-4 text-accent shrink-0" />
                  <a
                    href={`mailto:${school.email}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {school.email}
                  </a>
                </div>
              )}
            </div>
            {socialLinks.length > 0 && (
              <div className="mt-6 pt-5 border-t border-border">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Follow Us
                </p>
                <div className="flex items-center gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.Icon;
                    return (
                      <a
                        key={link.key}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={link.label}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                        data-ocid={`about.social.${link.key}`}
                      >
                        <Icon className="size-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-elevated aspect-video"
          >
            <img
              src={imgSrc}
              alt="School campus"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactSection({ section }: { section: IndexPageSection }) {
  const style: React.CSSProperties = {};
  if (section.bgColor) style.backgroundColor = section.bgColor;
  return (
    <section
      className="py-20"
      style={Object.keys(style).length ? style : undefined}
      id="contact"
      data-ocid="contact.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Phone className="size-6 text-primary" />
        </div>
        <h2
          className="font-display text-3xl font-bold text-foreground mb-4"
          style={section.textColor ? { color: section.textColor } : {}}
        >
          {section.title || "Contact Us"}
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
          {section.description}
        </p>
      </div>
    </section>
  );
}

function TestimonialsSection({ section }: { section: IndexPageSection }) {
  const style: React.CSSProperties = {};
  if (section.bgColor) style.backgroundColor = section.bgColor;
  return (
    <section
      className="py-20"
      style={Object.keys(style).length ? style : undefined}
      id="testimonials"
      data-ocid="testimonials.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="size-6 text-primary" />
          </div>
          <h2
            className="font-display text-3xl font-bold text-foreground"
            style={section.textColor ? { color: section.textColor } : {}}
          >
            {section.title || "What People Say"}
          </h2>
          {section.description && (
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              {section.description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function CustomSection({ section }: { section: IndexPageSection }) {
  const style: React.CSSProperties = {};
  if (section.bgColor) style.backgroundColor = section.bgColor;
  return (
    <section
      className="py-20"
      style={Object.keys(style).length ? style : undefined}
      data-ocid={`custom_section.${section.id}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className={
            section.imageFileId
              ? "grid lg:grid-cols-2 gap-12 items-center"
              : "max-w-2xl mx-auto text-center"
          }
        >
          <div>
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <MessageSquare className="size-5 text-primary" />
            </div>
            <h2
              className="font-display text-3xl font-bold text-foreground mb-4"
              style={section.textColor ? { color: section.textColor } : {}}
            >
              {section.title}
            </h2>
            {section.description && (
              <p className="text-muted-foreground leading-relaxed">
                {section.description}
              </p>
            )}
          </div>
          {section.imageFileId && (
            <div className="rounded-2xl overflow-hidden shadow-elevated aspect-video">
              <img
                src={section.imageFileId}
                alt={section.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────

function PageSkeleton() {
  return (
    <div className="animate-pulse" data-ocid="landing.loading_state">
      <div className="h-16 bg-card border-b border-border" />
      <div className="min-h-[60vh] bg-primary/20 flex items-center px-8">
        <div className="space-y-4 max-w-xl">
          <Skeleton className="h-14 w-96" />
          <Skeleton className="h-5 w-80" />
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-11 w-40" />
            <Skeleton className="h-11 w-32" />
          </div>
        </div>
      </div>
      <div className="py-20 px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-8 w-64 mx-auto mb-4" />
          <Skeleton className="h-4 w-96 mx-auto mb-12" />
          <div className="grid grid-cols-5 gap-6">
            {(["sk1", "sk2", "sk3", "sk4", "sk5"] as const).map((sk) => (
              <Skeleton key={sk} className="h-32 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function PublicLandingPage() {
  const { data: school } = useSchoolInfo();
  const { data: rawConfig, isLoading } = useGetIndexPageConfig();

  if (isLoading) {
    return (
      <PublicLayout>
        <PageSkeleton />
      </PublicLayout>
    );
  }

  // No config or not published — show minimal placeholder
  if (!rawConfig || !rawConfig.isPublished) {
    return (
      <PublicLayout>
        <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary">
                <BookMarked className="size-5 text-primary-foreground" />
              </div>
              <p className="font-bold font-display text-foreground text-sm">
                {school?.name ?? "SHUBH SCHOOL ERP"}
              </p>
            </div>
            <Link to="/login">
              <Button
                size="sm"
                className="font-semibold"
                data-ocid="public.login_button"
              >
                Login to ERP
              </Button>
            </Link>
          </div>
        </nav>
        <div
          className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-background"
          data-ocid="landing.placeholder"
        >
          <div className="flex size-16 items-center justify-center rounded-2xl bg-primary mb-6">
            <BookMarked className="size-8 text-primary-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            {school?.name ?? "SHUBH SCHOOL ERP"}
          </h1>
          <p className="text-muted-foreground mb-8 text-center max-w-sm">
            School Management System
          </p>
          <Link to="/login">
            <Button
              size="lg"
              className="font-semibold"
              data-ocid="landing.login_button"
            >
              Login to Dashboard
            </Button>
          </Link>
        </div>
      </PublicLayout>
    );
  }

  const config = rawConfig;
  const visibleSections = [...config.sections]
    .filter((s) => s.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <PublicLayout>
      <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary">
              <BookMarked className="size-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold font-display text-foreground text-sm leading-none">
                {school?.name ?? config.heroTitle ?? "SHUBH SCHOOL ERP"}
              </p>
              <p className="text-[10px] text-muted-foreground">
                School Management System
              </p>
            </div>
          </div>
          <Link to="/login">
            <Button
              data-ocid="public.login_button"
              size="sm"
              className="font-semibold"
            >
              Login to ERP
            </Button>
          </Link>
        </div>
      </nav>
      <HeroSection config={config} school={school} />
      {visibleSections.map((section) => {
        switch (section.sectionType) {
          case "features":
            return (
              <FeaturesSection
                key={section.id}
                section={section}
                config={config}
              />
            );
          case "about":
            return (
              <AboutSection
                key={section.id}
                section={section}
                school={school}
              />
            );
          case "contact":
            return <ContactSection key={section.id} section={section} />;
          case "testimonials":
            return <TestimonialsSection key={section.id} section={section} />;
          case "custom":
            return <CustomSection key={section.id} section={section} />;
          default:
            return null;
        }
      })}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookMarked className="size-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              {school?.name ?? "SHUBH SCHOOL ERP"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </PublicLayout>
  );
}
