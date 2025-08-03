"use client";

import CosmicNavigation from "@/components/cosmic/CosmicNavigation";
import HeroSection from "@/components/cosmic/HeroSection";
import GallerySection from "@/components/cosmic/GallerySection";
import PricingSection from "@/components/cosmic/PricingSection";
import CosmicFooter from "@/components/cosmic/CosmicFooter";
import ParticleField from "@/components/cosmic/ParticleField";

export default function Page() {
  return (
    <div
      className="cosmic-bg min-h-screen relative overflow-hidden"
      data-oid="3ap_4:m">

      {/* Particle Field Background */}
      <ParticleField data-oid="6hdos_i" />

      {/* Navigation */}
      <CosmicNavigation data-oid="l2gunwl" />

      {/* Main Content */}
      <main data-oid="52ahmwg">
        <HeroSection data-oid="xii1cd4" />
        <GallerySection data-oid="tki7m6z" />
        <PricingSection data-oid="e9-y_fy" />
      </main>

      {/* Footer */}
      <CosmicFooter data-oid="-h2qlfq" />

      {/* Ambient Glow Effects */}
      <div
        className="fixed top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"
        data-oid="11v:qtj" />

      <div
        className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-plasma-purple/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"
        style={{ animationDelay: "1.5s" }}
        data-oid="g6oni6_" />

      <div
        className="fixed top-3/4 left-1/2 w-64 h-64 bg-warning-orange/5 rounded-full blur-3xl pointer-events-none animate-pulse-slow"
        style={{ animationDelay: "3s" }}
        data-oid="g4tbo2a" />

    </div>);

}