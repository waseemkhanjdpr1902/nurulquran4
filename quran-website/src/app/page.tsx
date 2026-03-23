"use client";

import { useState, useEffect, useRef } from "react";
import { surahs, featuredVerses, stats } from "@/lib/quran-data";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import FeaturedVerse from "@/components/FeaturedVerse";
import SurahGrid from "@/components/SurahGrid";
import AIAssistant from "@/components/AIAssistant";
import DonationSection from "@/components/DonationSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("home");

  return (
    <main className="min-h-screen bg-ink relative">
      {/* Background ambient effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-emerald/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-lapis/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <HeroSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <StatsBar />
        <FeaturedVerse />
        <SurahGrid searchQuery={searchQuery} />
        <AIAssistant />
        <DonationSection />
        <Footer />
      </div>
    </main>
  );
}
