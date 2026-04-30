"use client";

import { useBrand } from "@/context/BrandContext";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const { brandName } = useBrand();

  return (
    <div className="pt-24 pb-16 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-foreground mb-6"
          >
            The Vision Behind <span className="website-text">{brandName}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground leading-relaxed"
          >
            We are driven by a single purpose: to democratize artificial intelligence. Through our strategic partnership with Shambho.ai, we bring the revolutionary SimplAgent technology directly to businesses of all sizes.
          </motion.p>
        </div>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-border"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-muted-indigo to-teal opacity-90 mix-blend-multiply" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
               <h3 className="text-4xl font-bold text-white mb-6">Shambho.ai</h3>
               <p className="text-xl text-indigo-100 font-light italic border-l-4 border-teal pl-4 text-left">
                 "Our mission is to create agents that not only compute, but comprehend. SimplAgent is the bridge between human intent and machine execution."
               </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At {brandName}, we believe that AI should not be restricted to large tech companies with massive engineering teams. Using the **Shambho.ai ecosystem**, we have simplified the entire process of deploying intelligent agents.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              The **SimplAgent framework** allows you to configure conversational forms, knowledge-base retrieval (RAG), and dynamic action tools through a beautiful, intuitive interface. We are not just building software; we are building your next digital workforce.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                "Democratizing advanced Language Models",
                "Providing No-Code SimplAgent configurations",
                "Ensuring transparent and safe AI behavior",
                "Seamless scalability from startups to enterprise"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-teal" size={20} />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6 bg-card p-6 rounded-2xl border border-border shadow-sm">
              <div className="border-l-4 border-muted-indigo pl-4">
                <p className="text-3xl font-bold text-foreground">10M+</p>
                <p className="text-sm text-muted-foreground">Conversations Handled</p>
              </div>
              <div className="border-l-4 border-teal pl-4">
                <p className="text-3xl font-bold text-foreground">99.9%</p>
                <p className="text-sm text-muted-foreground">Uptime via Shambho.ai</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
