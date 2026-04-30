"use client";

import { useBrand } from "@/context/BrandContext";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  ExternalLink,
  Shield,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { brandName } = useBrand();

  return (
    <div className="flex flex-col min-h-dvh">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-36 md:pb-32 overflow-hidden gradient-hero-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/10 text-teal text-sm font-bold mb-6 border border-teal/20"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-teal animate-pulse"></span>
              Powered by Shambho.ai & SimplAgent Technologies
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-8"
            >
              Build Intelligent AI Workflows with{" "}
              <span className="website-text">{brandName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-muted-foreground mb-10 leading-relaxed"
            >
              Experience unparalleled AI automation. Whether you need autonomous
              customer support, dynamic CRMs, or intelligent form routing,{" "}
              {brandName} uses the robust SimplAgent framework to turn complex
              tasks into seamless conversations.
            </motion.p>

            {/* Updated Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="https://app.simplagents.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary text-lg shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                Launch App <ArrowRight size={20} className="ml-2" />
              </Link>

              <Link
                href="https://simplagents.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary text-lg shadow-sm hover:shadow"
              >
                Visit SimplAgents{" "}
                <ExternalLink size={18} className="ml-2 inline-block" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                The Shambho.ai Advantage
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                As a proud partner of the Shambho.ai ecosystem, {brandName}
                provides enterprise-grade AI agents directly out of the box.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Our platform integrates the SimplAgent framework—allowing you to
                visually build, test, and deploy AI bots that understand
                context, fetch live data, and trigger actions.
              </p>

              <ul className="space-y-4 pt-4">
                {[
                  "No-code visual agent builder",
                  "Conversational AI Forms & Surveys",
                  "CRM Integrations",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-foreground font-medium"
                  >
                    <div className="w-6 h-6 rounded-full bg-teal/20 flex items-center justify-center text-teal">
                      <Sparkles size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-125 rounded-3xl overflow-hidden bg-linear-to-br from-muted-indigo/20 to-teal/20 border border-border shadow-md flex items-center justify-center"
            >
              <div className="bg-card p-8 rounded-2xl shadow-xl w-3/4 border border-border">
                <div className="flex items-center gap-4 mb-6 border-b border-border pb-4">
                  <div className="w-12 h-12 bg-muted-indigo rounded-lg flex items-center justify-center text-white">
                    <Bot size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-lg">
                      SimplAgent
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Status: Active & Learning
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="h-4 bg-muted rounded-md w-full"></div>
                  <div className="h-4 bg-muted rounded-md w-5/6"></div>
                  <div className="h-4 bg-muted rounded-md w-4/6"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose {brandName}?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powered by Shambho.ai, combining cutting-edge AI with business
              tools.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast SimplAgents",
                desc: "Deploy AI agents in minutes.",
              },
              {
                icon: Workflow,
                title: "Dynamic Routing",
                desc: "Smart routing to tools, forms, or humans.",
              },
              {
                icon: Shield,
                title: "Enterprise Grade Security",
                desc: "Protected by advanced security protocols.",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="form-card p-8 group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-muted-indigo/10 rounded-xl flex items-center justify-center text-muted-indigo mb-6 group-hover:bg-muted-indigo group-hover:text-white transition-all">
                  <feature.icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden bg-muted-indigo">
        <div className="max-w-4xl mx-auto px-4 relative text-center z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to transform your business with AI?
          </h2>

          <p className="text-xl text-indigo-200 mb-10 leading-relaxed">
            Join the {brandName} ecosystem today.
          </p>

          <Link
            href="https://app.simplagents.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl bg-white text-muted-indigo font-bold hover:bg-gray-100 transition-colors shadow-xl"
          >
            Start Your Journey Now
          </Link>
        </div>
      </section>
    </div>
  );
}