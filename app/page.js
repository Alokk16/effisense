import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card"; // Keep this for Testimonials
import Image from "next/image";
import {
  featuresData,
  howItWorksData, // <-- We will use this
  statsData,
  testimonialsData,
} from "@/data/landing";
import Link from "next/link";
import { WavyBackground } from "@/components/ui/wavy-background";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

// --- ADDED ---
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
// --- END ADDED ---

const LandingPage = () => {
  // --- ADDED ---
  // We must transform your `howItWorksData` to fit the new component
  const stickyScrollContent = howItWorksData.map((step) => ({
    title: step.title,
    description: step.description,
    // The new component's "content" prop is for the visual
    // We'll just re-create the circular icon style you had before
    content: (
      <div className="h-full w-full bg-white flex items-center justify-center text-neutral-500">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
          {/* We assume step.icon is a React component like <Icon /> */}
          {React.cloneElement(step.icon, {
            className: "w-10 h-10 text-blue-600",
          })}
        </div>
      </div>
    ),
  }));
  // --- END ADDED ---

  return (
    <div className="min-h-screen bg-white">
      {/* --- HERO SECTION --- */}
      <WavyBackground
        className="max-w-4xl mx-auto pb-40 min-h-[70vh] flex flex-col items-center justify-center"
        backgroundFill="white"
        waveWidth={50}
        colors={["#3b82f6", "#60a5fa", "#fd93f1ff"]}
      >
        <div className="flex flex-col items-center justify-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black max-w-4xl text-center mx-auto">
            Take Control of Your Finances
          </h1>
          <p className="text-black/80 max-w-lg mx-auto my-6 text-center">
            Join thousands of users who are already managing their finances
            smarter with Effisense.
          </p>
          <Link href="/dashboard">
            <Button
              size="lg"
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Sign Up for Free
            </Button>
          </Link>
        </div>
      </WavyBackground>

      {/* Stats Section (Unchanged) */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section (Unchanged) */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything you need to manage your finances
          </h2>
          <BentoGrid className="max-w-4xl mx-auto">
            {featuresData.map((feature, index) => (
              <BentoGridItem
                key={index}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* --- UPDATED HOW IT WORKS SECTION --- */}
      {/* We remove the old <section> and replace it with the new component */}
      {/* We add a title heading manually before the component */}
      <h2 className="text-3xl font-bold text-center -mb-16 pt-20">
        How It Works
      </h2>
      <StickyScroll content={stickyScrollContent} />
      {/* --- END UPDATED HOW IT WORKS SECTION --- */}

      {/* Testimonials Section (Unchanged) */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="pt-4">
                  <div className="flex items-center mb-4">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div className="ml-4">
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600">{testimonial.quote}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section (Unchanged) */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already managing their finances
            smarter with Welth
          </p>
          <Link href="/dashboard">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 animate-bounce"
            >
              Start Free Trial
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;