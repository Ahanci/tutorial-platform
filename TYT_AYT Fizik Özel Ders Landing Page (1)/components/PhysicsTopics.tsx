import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  AtomIcon, 
  FormulaIcon, 
  WaveIcon, 
  LightningIcon,
  GraphIcon,
  MotionIcon,
  ForceIcon,
  EnergyIcon,
  TemperatureIcon,
  PressureIcon,
  MagnetIcon,
  VectorIcon,
  OpticsIcon,
  CircuitIcon,
  FluidIcon,
  OscillationIcon,
  QuantumIcon,
  RelativityIcon,
  SoundIcon,
  FrictionIcon,
  RotationIcon,
  ElasticityIcon,
  RadiationIcon,
  CapacitorIcon,
  InductorIcon,
  PendulumIcon,
  ProjectileIcon,
  CentrifugalIcon,
  ConductionIcon,
  RefractionIcon,
  InterferenceIcon,
  PolarizationIcon
} from "./PhysicsIcons";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export function PhysicsTopics() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  const physicsTopics = [
    { name: "Hareket", icon: <MotionIcon className="w-6 h-6 text-blue-600" />, color: "blue" },
    { name: "Kuvvet", icon: <ForceIcon className="w-6 h-6 text-red-500" />, color: "red" },
    { name: "Enerji", icon: <EnergyIcon className="w-6 h-6 text-yellow-500" />, color: "yellow" },
    { name: "Atom Fiziği", icon: <AtomIcon className="w-6 h-6 text-primary" />, color: "primary" },
    { name: "Elektrik", icon: <LightningIcon className="w-6 h-6 text-purple-500" />, color: "purple" },
    { name: "Manyetizma", icon: <MagnetIcon className="w-6 h-6 text-pink-500" />, color: "pink" },
    { name: "Dalgalar", icon: <WaveIcon className="w-6 h-6 text-green-500" />, color: "green" },
    { name: "Optik", icon: <OpticsIcon className="w-6 h-6 text-indigo-500" />, color: "indigo" },
    { name: "Ses", icon: <SoundIcon className="w-6 h-6 text-orange-500" />, color: "orange" },
    { name: "Sıcaklık", icon: <TemperatureIcon className="w-6 h-6 text-red-400" />, color: "red" },
    { name: "Basınç", icon: <PressureIcon className="w-6 h-6 text-blue-400" />, color: "blue" },
    { name: "Akışkanlar", icon: <FluidIcon className="w-6 h-6 text-cyan-500" />, color: "cyan" },
    { name: "Salınım", icon: <OscillationIcon className="w-6 h-6 text-violet-500" />, color: "violet" },
    { name: "Dönel Hareket", icon: <RotationIcon className="w-6 h-6 text-emerald-500" />, color: "emerald" },
    { name: "Sürtünme", icon: <FrictionIcon className="w-6 h-6 text-amber-600" />, color: "amber" },
    { name: "Elastikiyet", icon: <ElasticityIcon className="w-6 h-6 text-teal-500" />, color: "teal" },
    { name: "Vektörler", icon: <VectorIcon className="w-6 h-6 text-slate-600" />, color: "slate" },
    { name: "Grafik Analizi", icon: <GraphIcon className="w-6 h-6 text-gray-600" />, color: "gray" },
    { name: "Formüller", icon: <FormulaIcon className="w-6 h-6 text-zinc-600" />, color: "zinc" },
    { name: "Devreler", icon: <CircuitIcon className="w-6 h-6 text-rose-500" />, color: "rose" },
    { name: "Kondansatör", icon: <CapacitorIcon className="w-6 h-6 text-lime-500" />, color: "lime" },
    { name: "Bobin", icon: <InductorIcon className="w-6 h-6 text-sky-500" />, color: "sky" },
    { name: "Radyasyon", icon: <RadiationIcon className="w-6 h-6 text-red-600" />, color: "red" },
    { name: "Kuantum", icon: <QuantumIcon className="w-6 h-6 text-purple-600" />, color: "purple" },
    { name: "Görelilik", icon: <RelativityIcon className="w-6 h-6 text-indigo-600" />, color: "indigo" },
    { name: "Sarkaç", icon: <PendulumIcon className="w-6 h-6 text-green-600" />, color: "green" },
    { name: "Atış Hareketi", icon: <ProjectileIcon className="w-6 h-6 text-orange-600" />, color: "orange" },
    { name: "Merkezcil Kuvvet", icon: <CentrifugalIcon className="w-6 h-6 text-pink-600" />, color: "pink" },
    { name: "Isı İletimi", icon: <ConductionIcon className="w-6 h-6 text-yellow-600" />, color: "yellow" },
    { name: "Kırılma", icon: <RefractionIcon className="w-6 h-6 text-blue-500" />, color: "blue" },
    { name: "Girişim", icon: <InterferenceIcon className="w-6 h-6 text-violet-600" />, color: "violet" },
    { name: "Polarizasyon", icon: <PolarizationIcon className="w-6 h-6 text-emerald-600" />, color: "emerald" }
  ];

  // Otomatik kaydırma
  useEffect(() => {
    if (!isAutoScrolling) return;

    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const scrollAmount = 120; // Her seferinde kaydırılacak mesafe
        
        // Eğer sona ulaştıysak başa dön
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }
    }, 3000); // 3 saniyede bir kaydır

    return () => clearInterval(interval);
  }, [isAutoScrolling]);

  // Scroll durumunu kontrol et
  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      );
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollButtons);
      checkScrollButtons(); // İlk kontrolü yap
      
      return () => container.removeEventListener('scroll', checkScrollButtons);
    }
  }, []);

  const scrollLeft = () => {
    setIsAutoScrolling(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -240, behavior: 'smooth' });
    }
    // 5 saniye sonra otomatik kaydırmayı tekrar başlat
    setTimeout(() => setIsAutoScrolling(true), 5000);
  };

  const scrollRight = () => {
    setIsAutoScrolling(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
    // 5 saniye sonra otomatik kaydırmayı tekrar başlat
    setTimeout(() => setIsAutoScrolling(true), 5000);
  };

  return (
    <section id="topics" className="py-16 bg-gradient-to-br from-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            📚 Fizik Konularımız
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            30+ Kapsamlı Fizik Konusu
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            TYT ve AYT müfredatının tüm konularını detaylı şekilde işliyoruz. 
            Her konu için özel problem çözüm teknikleri ve pratik yöntemler öğrenin.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Sol Navigasyon Butonu */}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm shadow-lg hover:bg-background/90 transition-all duration-300 ${
              !canScrollLeft ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'
            }`}
            onClick={scrollLeft}
            disabled={!canScrollLeft}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          {/* Kaydırılabilir Container */}
          <div 
            ref={scrollContainerRef}
            className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide mx-12"
            onMouseEnter={() => setIsAutoScrolling(false)}
            onMouseLeave={() => setIsAutoScrolling(true)}
          >
            {physicsTopics.map((topic, index) => (
              <div 
                key={index}
                className="flex-shrink-0 flex flex-col items-center p-4 bg-card border border-border/50 rounded-xl hover:border-primary/20 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group min-w-[120px]"
              >
                <div className="p-3 bg-primary/5 rounded-lg group-hover:bg-primary/10 transition-colors mb-3 group-hover:scale-110">
                  {topic.icon}
                </div>
                <span className="text-sm font-medium text-center leading-tight">{topic.name}</span>
              </div>
            ))}
          </div>

          {/* Sağ Navigasyon Butonu */}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm shadow-lg hover:bg-background/90 transition-all duration-300 ${
              !canScrollRight ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'
            }`}
            onClick={scrollRight}
            disabled={!canScrollRight}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          {/* Otomatik Kaydırma Göstergesi */}
          <div className="flex justify-center mt-6">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <div className={`w-2 h-2 rounded-full transition-colors ${isAutoScrolling ? 'bg-primary animate-pulse' : 'bg-muted'}`}></div>
              <span>{isAutoScrolling ? 'Otomatik kaydırma aktif' : 'Manuel kontrol'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}