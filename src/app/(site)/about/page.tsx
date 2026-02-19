import AboutSection from "@/components/About/AboutSection";
import Breadcrumb from "@/components/Breadcrumb";
import CallToAction from "@/components/CallToAction";
import Features from "@/components/Home/Features";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | NexAI - Next.js Template for AI Tools",
  description: "This is About page for NexAI",
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb pageTitle="About Me" />
      <AboutSection />
      <Features />
      <CallToAction />
    </>
  );
};

export default AboutPage;

