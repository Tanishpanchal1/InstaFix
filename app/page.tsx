'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Zap, 
  Droplets, 
  Wind, 
  Hammer, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from "@/components/ui/neon-button";
import { GlowCard } from "@/components/ui/spotlight-card";
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";
import IntroAnimation from "@/components/ui/scroll-morph-hero";

const services = [
  { id: 'electrician', name: 'Electrician', icon: Zap, color: 'blue', price: '199' },
  { id: 'plumbing', name: 'Plumbing', icon: Droplets, color: 'purple', price: '249' },
  { id: 'cleaning', name: 'Cleaning', icon: Wind, color: 'green', price: '299' },
  { id: 'repair', name: 'Appliance Repair', icon: Hammer, color: 'orange', price: '399' },
];

const features = [
  { title: '60-Min Arrival', description: 'Get a professional at your doorstep in under an hour.', icon: Clock },
  { title: 'Verified Pros', description: 'Every technician is background-checked and highly rated.', icon: ShieldCheck },
  { title: 'Live Tracking', description: 'Track your technician in real-time on the map.', icon: MapPin },
];

export default function LandingPage() {
  // Removed local Navbar state and component

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30">
      {/* Navbar removed as it's now in RootLayout */}

      {/* Hero Section with Morph Animation */}
      <section className="relative overflow-hidden">
        <IntroAnimation />
      </section>

      {/* Scroll Animation Section */}
      <section className="bg-zinc-950">
        <ContainerScroll
          titleComponent={
            <>
              <h2 className="text-4xl font-semibold text-white">
                Experience the future of <br />
                <span className="text-5xl md:text-[6rem] font-bold mt-1 leading-none text-blue-500">
                  Home Maintenance
                </span>
              </h2>
            </>
          }
        >
          <div className="w-full h-full bg-zinc-900 flex items-center justify-center p-8">
             <div className="grid grid-cols-2 md:grid-cols-3 gap-8 w-full">
                {features.map((f, i) => (
                  <div key={i} className="p-6 bg-zinc-800/50 rounded-3xl border border-white/5">
                    <f.icon className="w-10 h-10 text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                    <p className="text-zinc-400 text-sm">{f.description}</p>
                  </div>
                ))}
             </div>
          </div>
        </ContainerScroll>
      </section>

      {/* Service Grid with Glow Cards */}
      <section id="services" className="py-32 bg-black relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-4">Our Services</h2>
              <p className="text-zinc-500">Choose from our range of expert services</p>
            </div>
            <Button variant="ghost" neon={false} className="text-blue-500">
              View all <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Link href={`/book/${service.id}`} key={service.id}>
                <GlowCard
                  glowColor={service.color as any}
                  customSize
                  className="h-[350px] flex flex-col justify-between p-8 group cursor-pointer"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <service.icon className={cn("w-7 h-7", `text-${service.color}-500`)} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                    <p className="text-zinc-500">Professional {service.name.toLowerCase()} services at your doorstep.</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Starts ₹{service.price}</span>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </GlowCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-blue-600 to-blue-800 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-500/20">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-white rounded-full blur-[120px]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to get fixed?</h2>
          <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of happy customers in Whitefield who trust InstaFix for their home needs.
          </p>
          <Button variant="solid" size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-12 py-6 text-xl rounded-2xl">
            Book Your First Service
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-500 py-24 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-white mb-8">
              <Zap className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold">InstaFix</span>
            </div>
            <p className="text-sm leading-relaxed">
              Hyperlocal on-demand home services. Professional help at your doorstep in 60 minutes.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Electrician</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Plumbing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cleaning</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 text-center text-xs">
          © {new Date().getFullYear()} InstaFix Technologies. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
