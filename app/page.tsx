import { SectionHeader } from "@/components/SectionHeader";
import { LeadForm } from "@/components/LeadForm";
import { ResultsGallery } from "@/components/ResultsGallery";
import { TrainerPhoto } from "@/components/TrainerPhoto";
import { TrustBar } from "@/components/TrustBar";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { FeaturedReviews } from "@/components/FeaturedReviews";
import { ScheduleWidget } from "@/components/ScheduleWidget";
import { SITE_NAME, ADDRESS } from "@/lib/constants";
import { generateLocalBusinessSchema } from "@/lib/schema";
import { facebookReviews } from "@/lib/facebook-reviews";
import { featuredReviews } from "@/lib/featuredReviews";
import { env } from "@/lib/env";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

const howItWorks = [
  {
    step: "1",
    title: "Book Your Session",
    description:
      "Choose your preferred service and book a session through our easy online booking system.",
  },
  {
    step: "2",
    title: "Meet Your Trainer",
    description:
      "Get to know your trainer and discuss your fitness goals during your first session.",
  },
  {
    step: "3",
    title: "See Your Progress",
    description:
      "Follow your structured program and watch your strength, performance, and confidence grow.",
  },
];

export const metadata: Metadata = {
  title: "Personal Training in Carol Stream, IL | 222 Fit",
  description: "More than a gym. A place to become. 222 Fit is a training community in Carol Stream, IL built on purpose, progression, and connection. Serving Carol Stream, Wheaton, Glen Ellyn, and surrounding areas.",
};

export default function HomePage() {
  const localBusinessSchema = generateLocalBusinessSchema();
  const featuredReviewSchema =
    featuredReviews.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: SITE_NAME,
          url: env.NEXT_PUBLIC_SITE_URL,
          address: {
            "@type": "PostalAddress",
            streetAddress: ADDRESS.street,
            addressLocality: ADDRESS.city,
            addressRegion: ADDRESS.state,
            postalCode: ADDRESS.zip,
            addressCountry: "US",
          },
          review: featuredReviews.map((review) => ({
            "@type": "Review",
            author: {
              "@type": "Person",
              name: review.author,
            },
            datePublished: review.date,
            reviewBody: review.text,
            reviewRating: {
              "@type": "Rating",
              ratingValue: review.rating,
              bestRating: "5",
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {featuredReviewSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(featuredReviewSchema) }}
        />
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/3 py-20 md:py-32">
        {/* Logo Watermark Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-full h-full max-w-4xl max-h-4xl">
            <Image
              src="/images/logo.png"
              alt=""
              fill
              className="object-contain opacity-[0.185] brightness-110 contrast-90 blur-[2px]"
              style={{
                filter: 'brightness(1.1) contrast(0.9) blur(2px)',
              }}
              sizes="(max-width: 768px) 100vw, 80vw"
              unoptimized
              aria-hidden="true"
            />
          </div>
        </div>
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/25 to-background/40 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary relative z-10">
              Welcome to 222 Fit
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl relative z-10">
              More Than a Gym. A Place to Become.
            </h1>
            <p className="mt-6 text-xl font-medium text-foreground sm:text-2xl relative z-10">
              A training community built on purpose, progression, and connection.
            </p>
            <p className="mt-4 text-lg text-muted-foreground relative z-10">
              Through structured programming, intentional coaching, and a community that believes in showing up for one another, we help individuals build strength, improve performance, and find confidence in what they&apos;re capable of.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center relative z-10">
              <Link
                href="#class-schedule"
                className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                View Class Schedule
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-md border border-primary/30 bg-transparent px-8 py-3 text-sm font-medium text-primary transition-all hover:bg-primary/10 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                See Pricing
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <TrustBar />
          </div>
        </div>
      </section>

      {/* Class Schedule */}
      <section
        id="class-schedule"
        className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-16 md:py-20"
      >
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Find a Class & Book Online"
            subtitle="Class Schedule"
            description="Browse the live class schedule and reserve your spot in seconds. Updated in real time."
          />
          <div className="mx-auto mt-10 max-w-5xl">
            <div className="rounded-2xl border border-primary/10 bg-card p-3 shadow-md sm:p-5 md:p-6">
              <ScheduleWidget />
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Don&apos;t see what you&apos;re looking for?{" "}
              <Link
                href="/contact"
                className="font-medium text-primary hover:underline"
              >
                Reach out and we&apos;ll help you find the right fit
                <ArrowRight className="ml-1 inline h-3 w-3" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Trainer Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              {/* Trainer Photo */}
              <TrainerPhoto />

              {/* Trainer Content */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold md:text-4xl">Meet the Trainer</h2>
                  <div className="mt-4 space-y-2">
                    <p className="text-lg font-semibold text-primary">
                      Certified Personal Trainer & Group Fitness Instructor
                    </p>
                    <p className="text-muted-foreground">
                      Bachelor's Degree in Exercise Science
                    </p>
                    <p className="text-sm text-muted-foreground mt-3">
                      Serving Carol Stream, Wheaton, Glen Ellyn, and nearby communities.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-muted-foreground">
                  <p>
                    With over 8 years of experience in personal training and group fitness, 
                    Briana Orozco is passionate about helping people build a sustainable, 
                    confident relationship with exercise. Her coaching philosophy is rooted in 
                    a balanced approach to fitness—one that values consistency, structure, 
                    self-care, and a healthy relationship with food, while still allowing room 
                    to enjoy life.
                  </p>
                  <p>
                    She believes fitness should enhance your lifestyle, not control it. Every 
                    program is tailored to meet clients where they are, ensuring they feel 
                    supported, heard, and guided throughout their journey. Her goal is not just 
                    physical transformation, but long-term success built on confidence, education, 
                    and self-development.
                  </p>
                  <p>
                    What she loves most about fitness is the community it creates—the lifelong 
                    relationships, personal growth beyond the gym, and the powerful, life-changing 
                    transformations that happen along the way.
                  </p>
                  <p>
                    Outside of training, she enjoys traveling, competing in HYROX races, running, 
                    lifting, boxing, and discovering new coffee shops.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="How It Works"
            subtitle="Simple Process"
            description="Get started on your fitness journey in three easy steps"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {howItWorks.map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {item.step}
                </div>
                <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="What Clients Are Saying"
            subtitle="Client Reviews"
            description="Real feedback from clients in Carol Stream, Wheaton, Glen Ellyn, and surrounding areas"
          />
          {/* Facebook Reviews Carousel */}
          {facebookReviews.length > 0 && (
            <div className="mt-12 mx-auto max-w-4xl">
              <TestimonialCarousel
                testimonials={facebookReviews}
                autoRotate={true}
                rotateInterval={5000}
              />
            </div>
          )}
          {/* Featured Google Reviews */}
          <div className="mt-12">
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-semibold">Featured Google Reviews</h3>
              <p className="text-muted-foreground">
                Real feedback from local clients in Carol Stream
              </p>
            </div>
            <FeaturedReviews />
            <div className="mt-6 flex justify-center">
              <GoogleReviewsBadge />
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/testimonials"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all testimonials →
            </Link>
          </div>
        </div>
      </section>

      {/* Results Gallery */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Results Gallery"
            subtitle="Real Results"
            description="See the transformations our clients have achieved"
          />
          <div className="mt-12">
            {/* Add your result images to public/results/ folder */}
            {/* Name them: result-1.png, result-2.png, result-3.png, etc. */}
            {/* Supported formats: .jpg, .jpeg, .png, .webp */}
            <ResultsGallery
              images={[
                "/results/result-1.png",
                "/results/result-2.png",
                "/results/result-3.png",
                "/results/result-4.png",
                "/results/result-5.png",
                "/results/result-6.png",
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Frequently Asked Questions"
            subtitle="FAQ"
            description="Common questions about our services"
          />
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              View all FAQs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form Teaser */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <SectionHeader
              title="Get Started Today"
              subtitle="Contact Us"
              description="Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
            />
            <div className="mt-8">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
