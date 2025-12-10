import Link from "next/link";
import Image from "next/image";
import {
  Apple,
  Brain,
  Dumbbell,
  FlaskConical,
  HeartPulse,
  PenTool,
  Smile,
  Target,
} from "lucide-react";
import TestimonialsSection from "@/components/testimonials";
import OfferingsSection from "@/components/offerings";
import WellnessFrameworkPage from "@/components/offerings_section";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-[#0a0a0a] py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-blue-400 text-gray-900 rounded-full mb-4 shadow-md shadow-blue-400/30">
              Feed Your Mind. Unlock Limitless Focus.
            </span>
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight text-white mb-6">
              Sharper memory, faster thinking, deeper clarity —{" "}
              <span className="text-blue-400">all through food.</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Discover science-based nutrition that enhances brain function and
              supports long-term cognitive performance so you can think, learn,
              and create at your best.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                href="#framework"
                className="relative inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-lg font-semibold text-white rounded-full shadow-lg overflow-hidden transition duration-300 ease-in-out transform hover:scale-105 group"
              >
                {/* Bright blue-white gradient background */}
                <span className="absolute inset-0 bg-gradient-to-r from-[#51A2FF] via-[#E3F2FF] to-white opacity-95 group-hover:opacity-100 transition-all duration-500 blur-sm"></span>

                {/* Button text */}
                <span className="relative z-10 drop-shadow-sm text-black font-light ">
                  Get Your Nutrition Plan
                </span>
              </Link>
              <Link
                href="/contact-us"
                className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#FF416C] to-[#0072FF] opacity-90 group-hover:opacity-100 transition-all duration-500 blur-md"></span>
                <span className="relative z-10 font-light ">
                  Explore Programs
                </span>
              </Link>
            </div>
          </div>

          {/* Visual Placeholder */}
          <div className="hidden md:block">
            <div className="bg-gray-900 rounded-3xl p-6 shadow-2xl shadow-blue-400/20 overflow-hidden">
              <div className="aspect-square bg-[#0a0a0a] flex items-center justify-center rounded-2xl border-2 border-dashed border-blue-400/50">
                <Image
                  src="/BulldogmatHero.jpg" // 👈 your image file path (e.g. /public/logo.png)
                  alt="Life Framework Logo"
                  width={520}
                  height={520}
                  className="rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      {/* <section className="py-20 sm:py-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
            Tired of feeling overwhelmed and stuck?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            The modern world leaves many feeling <strong>overwhelmed</strong>,{" "}
            <strong>lacking direction</strong>, and{" "}
            <strong>struggling to maintain health goals</strong> due to mental
            fog and burnout. You have the ambition, but lack the integrated
            system.
          </p>
          <div className="relative inline-block px-6 py-3 bg-gray-800 rounded-full shadow-inner shadow-blue-400/20">
            <p className="text-2xl font-bold text-blue-400">
              The Solution: A Holistic System, Not Just Hacked Growth.
            </p>
          </div>
        </div>
      </section> */}

      {/* Framework Section */}
    <WellnessFrameworkPage/>

      {/* Offerings Section */}
     <OfferingsSection/>

      {/* Testimonials Section */}
    <TestimonialsSection/>

      {/* CTA Section */}
      <section id="consultation" className="py-20 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-gray-900 p-10 rounded-3xl shadow-2xl shadow-blue-400/30">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Ready to Begin Your Transformation?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Take Control of Your Mind, Body & Lifestyle Today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
                href="/login"
                className="relative inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-lg font-semibold text-white rounded-full shadow-lg overflow-hidden transition duration-300 ease-in-out transform hover:scale-105 group"
              >
                {/* Bright blue-white gradient background */}
                <span className="absolute inset-0 bg-gradient-to-r from-[#51A2FF] via-[#E3F2FF] to-white opacity-95 group-hover:opacity-100 transition-all duration-500 blur-sm"></span>

                {/* Button text */}
                <span className="relative z-10 drop-shadow-sm text-black font-light ">
                 Start Your Journey
                </span>
              </Link>
              <Link
                href="https://calendly.com/technical-webmytech/30min"
                className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#FF416C] to-[#0072FF] opacity-90 group-hover:opacity-100 transition-all duration-500 blur-md"></span>
                <span className="relative z-10 font-light ">
                 Book a Free Consultation
                </span>
              </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
