import { getAllPosts } from "@/lib/posts";
import AboutContent from "./AboutContent";

export const metadata = {
  title: "About",
  description:
    "Calm precision against AI sprawl: an architect turned real-time simulation engineer building voxel physics engines, VR rendering, mod frameworks, and multiplayer sync.",
  openGraph: {
    title: "About | 码工图形",
    description:
      "Calm precision against AI sprawl: an architect turned real-time simulation engineer building voxel physics engines, VR rendering, mod frameworks, and multiplayer sync.",
  },
  twitter: {
    card: "summary" as const,
    title: "About | 码工图形",
    description:
      "Calm precision against AI sprawl: an architect turned real-time simulation engineer building voxel physics engines, VR rendering, mod frameworks, and multiplayer sync.",
  },
};

const featuredSlugs = [
  "realtime-physical-based-rendering-a-personal-outline",
  "20251123-game-destruction-physics-art",
  "20250730-ai-gaming-roadmap",
];

export default function AboutPage() {
  const allPosts = getAllPosts();
  const posts = allPosts
    .filter((p) => featuredSlugs.includes(p.slug))
    .map(({ slug, title, abstract }) => ({ slug, title, abstract }));

  return <AboutContent posts={posts} />;
}
