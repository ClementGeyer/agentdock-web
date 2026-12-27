import { Closing } from "@/components/closing";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Stage } from "@/components/stage";
import { States } from "@/components/states";
import { Support } from "@/components/support";
import { Trust } from "@/components/trust";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stage />
        <States />
        <Trust />
        <Closing />
        <Support />
      </main>
      <Footer />
    </>
  );
}
