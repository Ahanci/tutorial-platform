import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  AtomIcon, 
  FormulaIcon, 
  WaveIcon, 
  LightningIcon,
  GearIcon,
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
  PolarizationIcon,
  RocketIcon,
  StarIcon,
  TrophyIcon,
  BrainIcon,
  TargetIcon,
  SparkleIcon,
  AwardIcon,
  GrowthIcon,
  IdeaBulbIcon,
  FlameIcon
} from "./PhysicsIcons";
import { Play, Star, Users, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Sol Kısım - İçerik */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                🚀 TYT/AYT 2025 Hazırlık
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-foreground">Fizik'te</span>{" "}
                <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                  Başarının
                </span>{" "}
                <span className="text-foreground">Anahtarı</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-2xl">
                Uzman eğitmenlerle birebir özel dersler, interaktif problem çözümleri ve 
                kişiselleştirilmiş öğrenme planlarıyla TYT/AYT fizik sınavlarında hedefine ulaş.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-semibold">1000+</div>
                  <div className="text-sm text-muted-foreground">Öğrenci</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-semibold">4.9/5</div>
                  <div className="text-sm text-muted-foreground">Memnuniyet</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-semibold">5000+</div>
                  <div className="text-sm text-muted-foreground">Ders Saati</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base">
                Ücretsiz Deneme Dersi Al
              </Button>
              <Button variant="outline" size="lg" className="text-base">
                <Play className="w-4 h-4 mr-2" />
                Tanıtım Videosunu İzle
              </Button>
            </div>
          </div>

          {/* Sağ Kısım - Motivational Visual */}
          <div className="relative">
            {/* Main Success Visual */}
            <div className="relative z-10 bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-lg border border-border/50 rounded-3xl p-8 shadow-2xl overflow-hidden">
              <div className="relative">
                {/* Top Achievement Icons */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    {/* Central Trophy */}
                    <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-full animate-pulse">
                      <TrophyIcon className="w-12 h-12 text-yellow-500" />
                    </div>
                    
                    {/* Surrounding Success Icons */}
                    <div className="absolute -top-2 -left-2 animate-bounce delay-100">
                      <StarIcon className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 animate-bounce delay-300">
                      <SparkleIcon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="absolute -bottom-2 -left-2 animate-bounce delay-500">
                      <AwardIcon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 animate-bounce delay-700">
                      <FlameIcon className="w-6 h-6 text-red-400" />
                    </div>
                  </div>
                </div>

                {/* Physics Success Elements */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                  {/* Fast Score Increase */}
                  <div className="flex flex-col items-center p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl group hover:scale-105 transition-transform">
                    <BrainIcon className="w-8 h-8 text-purple-500 mb-2 group-hover:animate-pulse" />
                    <span className="text-xs font-medium text-center">Hızlı Puan Artışı</span>
                  </div>
                  
                  {/* Target Achievement */}
                  <div className="flex flex-col items-center p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl group hover:scale-105 transition-transform">
                    <TargetIcon className="w-8 h-8 text-green-500 mb-2 group-hover:animate-pulse" />
                    <span className="text-xs font-medium text-center">Zaman Tasarrufu</span>
                  </div>
                  
                  {/* Effective Method */}
                  <div className="flex flex-col items-center p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl group hover:scale-105 transition-transform">
                    <IdeaBulbIcon className="w-8 h-8 text-blue-500 mb-2 group-hover:animate-pulse" />
                    <span className="text-xs font-medium text-center">Etkili Yöntem</span>
                  </div>
                </div>

                {/* Success Rocket */}
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <RocketIcon className="w-16 h-16 text-primary animate-bounce" />
                    <div className="absolute -top-1 -right-1">
                      <SparkleIcon className="w-4 h-4 text-yellow-400 animate-spin" />
                    </div>
                    <div className="absolute -bottom-1 -left-1">
                      <StarIcon className="w-4 h-4 text-blue-400 animate-ping" />
                    </div>
                  </div>
                </div>

                {/* Growth Chart */}
                <div className="bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <GrowthIcon className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-medium">TYT-AYT Fizik Puanın</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <StarIcon className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-medium text-primary">+85 Net</span>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="w-full bg-muted/50 rounded-full h-3 mb-2">
                      <div className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 h-3 rounded-full animate-pulse" style={{ width: '87%' }}></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>10 Net</span>
                      <span className="font-medium text-primary">95+ Net Hedefi! 🚀</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">3 ayda ortalama 75+ net artışı • 95% öğrenci başarısı</p>
                </div>

                {/* Floating Physics Elements */}
                <div className="absolute top-4 right-4 animate-float">
                  <AtomIcon className="w-6 h-6 text-primary/40" />
                </div>
                <div className="absolute bottom-4 left-4 animate-float-delayed">
                  <FormulaIcon className="w-6 h-6 text-blue-500/40" />
                </div>
                <div className="absolute top-1/2 left-2 animate-float-delayed-2">
                  <LightningIcon className="w-5 h-5 text-yellow-500/40" />
                </div>
                <div className="absolute top-1/3 right-2 animate-float-delayed-3">
                  <EnergyIcon className="w-5 h-5 text-purple-500/40" />
                </div>
              </div>
            </div>
            
            {/* Background Glow Effects */}
            <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-br from-yellow-400/10 to-orange-500/5 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-4 left-4 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-purple-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 -right-8 w-20 h-20 bg-gradient-to-br from-green-500/10 to-emerald-500/5 rounded-full blur-2xl animate-pulse delay-2000"></div>
            
            {/* Success Particles */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-yellow-400 rounded-full animate-ping delay-500"></div>
              <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-blue-400 rounded-full animate-ping delay-1500"></div>
              <div className="absolute top-1/2 left-1/3 w-1 h-1 bg-purple-400 rounded-full animate-ping delay-2500"></div>
              <div className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-green-400 rounded-full animate-ping delay-3500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}