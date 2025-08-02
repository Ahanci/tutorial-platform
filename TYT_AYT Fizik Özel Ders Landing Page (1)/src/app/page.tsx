import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PhysicsTopics } from "@/components/PhysicsTopics";
import { Services } from "@/components/Services";
import { Advantages } from "@/components/Advantages";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4">
        <Hero />
        <PhysicsTopics />
        <Services />
        <Advantages />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
