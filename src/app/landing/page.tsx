"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const features = [
  { title: "AI‑Driven Insights", description: "Predictive analytics for risk and wealth management." },
  { title: "Unified Customer 360", description: "All client data in one sleek view." },
  { title: "Real‑time Dashboard", description: "Live KPIs, charts and alerts with glass‑morphism aesthetics." },
  { title: "Secure Document AI", description: "Upload, OCR and extract critical data instantly." },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center">
      {/* Hero */}
      <section className="w-full py-24 bg-gradient-to-br from-primary to-accent text-center relative overflow-hidden">
        <motion.div
          className="container mx-auto px-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">IDBI Synapse</h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            The enterprise AI banking operating system for executives.
          </p>
          <Link
            href="/login"
            className="inline-block bg-white text-primary font-medium py-3 px-8 rounded-lg hover:bg-gray-100 transition"
          >
            Get Started
          </Link>
        </motion.div>
        {/* Decorative glass panel */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="glass absolute top-1/2 left-1/2 w-80 h-80 -translate-x-1/2 -translate-y-1/2 opacity-30" />
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-semibold text-center mb-10">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="p-6 bg-card dark:bg-card-dark rounded-xl shadow-soft hover:shadow-md transition"
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="text-xl font-medium mb-2">{f.title}</h3>
              <p className="text-muted-foreground">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="w-full py-8 bg-primary text-white text-center">
        <p className="mb-4">Ready to transform your banking operations?</p>
        <Link href="/login" className="bg-white text-primary font-medium py-2 px-6 rounded-lg hover:bg-gray-200 transition">
          Request a Demo
        </Link>
      </footer>
    </main>
  );
}
