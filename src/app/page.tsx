import { type Metadata } from "next";
import Header from "./_components/Home/Header";
import Perks from "./_components/Home/Perks";
import Programs from "./_components/Home/Programs";

export const metadata: Metadata = {
  title: "Bhumi NGO — Empowering Children & Youth Across India",
  description:
    "Bhumi is one of India's largest volunteer-driven NGOs. Join 12,000+ volunteers providing quality education and development programs for underprivileged children.",
  openGraph: {
    title: "Bhumi NGO — Empowering Children & Youth Across India",
    description:
      "Bhumi is one of India's largest volunteer-driven NGOs. Join 12,000+ volunteers providing quality education and development programs for underprivileged children.",
  },
}

export default async function Home() {

  return (
    <div>
      <Header/>
      <Perks/>
      <Programs/>
    </div>
  );
}
