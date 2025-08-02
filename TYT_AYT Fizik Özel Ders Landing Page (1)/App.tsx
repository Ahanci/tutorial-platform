"use client";

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PhysicsTopics } from "./components/PhysicsTopics";
import { Services } from "./components/Services";
import { Advantages } from "./components/Advantages";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <PhysicsTopics />
        <Services />
        <Advantages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}