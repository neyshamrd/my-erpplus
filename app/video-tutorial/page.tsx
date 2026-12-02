import type { Metadata } from "next";
import { VideoTutorial } from "@/components/video-tutorial";
import { siteConfig } from "@/lib/content-data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const content = siteConfig.videoTutorial as unknown as {
  title: string;
  description: string;
};

export const metadata: Metadata = {
  title: content.title,
  description: content.description,
};

export default function VideoTutorialPage() {
  return (
    <>
      <Navbar />
      <VideoTutorial />
      <Footer />
    </>
  );
}