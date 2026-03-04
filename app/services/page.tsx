'use client';

import React from 'react';
import { Zap, Droplets, Wind, Hammer, ChevronRight, Search } from 'lucide-react';
import { GlowCard } from "@/components/ui/spotlight-card";
import { Button } from "@/components/ui/neon-button";
import Link from 'next/link';

const categories = [
  { name: 'Electrical', icon: Zap, color: 'blue', count: 12 },
  { name: 'Plumbing', icon: Droplets, color: 'purple', count: 8 },
  { name: 'Cleaning', icon: Wind, color: 'green', count: 15 },
  { name: 'Repair', icon: Hammer, color: 'orange', count: 20 },
];

const allServices = [
  { id: '1', name: 'Fan Repair', category: 'Electrical', price: 199, time: '30 mins' },
  { id: '2', name: 'Switchboard Install', category: 'Electrical', price: 299, time: '45 mins' },
  { id: '3', name: 'Tap Leakage', category: 'Plumbing', price: 149, time: '20 mins' },
  { id: '4', name: 'Full House Cleaning', category: 'Cleaning', price: 1999, time: '4 hours' },
  { id: '5', name: 'AC Servicing', category: 'Repair', price: 499, time: '60 mins' },
  { id: '6', name: 'Washing Machine Repair', category: 'Repair', price: 399, time: '90 mins' },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search for a service (e.g. AC repair)" 
              className="w-full bg-zinc-900 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
        </header>

        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-8">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <GlowCard key={cat.name} glowColor={cat.color as any} customSize className="p-6 h-40 flex flex-col justify-between">
                <cat.icon className={`w-8 h-8 text-${cat.color}-500`} />
                <div>
                  <h3 className="font-bold text-lg">{cat.name}</h3>
                  <p className="text-zinc-500 text-sm">{cat.count} services</p>
                </div>
              </GlowCard>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-8">All Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServices.map((service) => (
              <div key={service.id} className="p-6 bg-zinc-900/50 border border-white/10 rounded-3xl hover:border-blue-500/50 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-blue-500 uppercase tracking-wider">{service.category}</span>
                    <h3 className="text-xl font-bold mt-1">{service.name}</h3>
                  </div>
                  <span className="text-lg font-bold">₹{service.price}</span>
                </div>
                <p className="text-zinc-500 text-sm mb-6">Estimated time: {service.time}</p>
                <Link href={`/book/${service.id}`}>
                  <Button variant="solid" className="w-full rounded-xl group-hover:bg-blue-600">
                    Book Now
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
