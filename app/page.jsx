import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Socials from "@/components/Socials";
import Club from "@/components/Club";
import Gear from "@/components/Gear";
import Catches from "@/components/Catches";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import { fisherman, socials, club, gear, catches } from "@/data/site";

export default function Home() {
  return (
    <>
      <Nav name={fisherman.name} />
      <Hero fisherman={fisherman} />
      <main>
        <About fisherman={fisherman} />
        <Socials socials={socials} />
        <Club club={club} />
        <Gear gear={gear} />
        <Catches catches={catches} />
      </main>
      <Footer name={fisherman.name} />
      <RevealOnScroll />
    </>
  );
}
