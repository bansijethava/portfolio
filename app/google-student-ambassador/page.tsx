import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AmbassadorJourneyContent from "@/components/AmbassadorJourneyContent";

export const metadata: Metadata = {
  title: "Google Student Ambassador Journey",
  description:
    "Explore Bansi Jethava's Google Student Ambassador (2026 Semester 2) selection, campus leadership vision, and community journey at AVPTI GTU College, Rajkot.",
};

export default function GoogleStudentAmbassadorPage() {
  return (
    <>
      <Navbar />
      <AmbassadorJourneyContent />
      <Footer />
    </>
  );
}
