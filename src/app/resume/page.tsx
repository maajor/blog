import ResumeContent from "./ResumeContent";

const description =
  "Résumé of Yidong Ma — graphics and game engineer. Experience at Taichi Graphics, Ubisoft Shanghai and NetEase, open-source projects, education and skills.";

export const metadata = {
  title: "Résumé",
  description,
  openGraph: {
    title: "Résumé | 码工图形",
    description,
  },
  twitter: {
    card: "summary" as const,
    title: "Résumé | 码工图形",
    description,
  },
};

export default function ResumePage() {
  return <ResumeContent />;
}
