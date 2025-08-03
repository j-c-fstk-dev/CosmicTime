"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Calendar, MapPin, Sparkles, Rocket, Zap } from "lucide-react";
import CosmicButton from "../ui/CosmicButton";
import GlassPanel from "../ui/GlassPanel";
import CosmicInput from "./CosmicInput";

export default function HeroSection() {
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateCertificate = () => {
    if (!date || !location) {
      // Show error message
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log("Creating certificate for:", { date, location });
    }, 2000);
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
      data-oid="h_ryjdz">

      {/* Hero Content */}
      <div
        className="max-w-6xl mx-auto text-center space-y-16"
        data-oid="g1qnhyx">

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-8"
          data-oid="9xk5_ni">

          <h1
            className="text-6xl md:text-8xl headline-futuristic text-nasa-white leading-tight"
            data-oid="n0i9ng_">

            <span
              className="bg-gradient-to-r from-electric-blue via-plasma-purple to-electric-blue bg-clip-text text-transparent animate-pulse-slow"
              data-oid="95_88i1">

              CosmicTime
            </span>
          </h1>

          <motion.p
            className="text-2xl md:text-3xl tech-mono text-electric-blue max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            data-oid="7t05b9n">

            Every Moment is a Galactic Journey
          </motion.p>

          <motion.p
            className="text-lg md:text-xl body-premium text-titanium-silver max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            data-oid="46fji59">

            Transform your special moments into NASA-grade certificates showing
            exact planetary positions during births, weddings, graduations using
            real astronomical data. A premium, scientifically credible keepsake
            for life's most important moments.
          </motion.p>
        </motion.div>

        {/* Mission Control Panel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          data-oid="v753vsf">

          <div
            className="holographic-border max-w-3xl mx-auto"
            data-oid="1b:g5nn">

            <GlassPanel className="p-8" data-oid=".zq6ckn">
              <div className="space-y-8" data-oid="4s53r1r">
                <div
                  className="flex items-center justify-center space-x-3 mb-8"
                  data-oid="q_6wunx">

                  <Rocket
                    className="w-8 h-8 text-electric-blue animate-pulse"
                    data-oid=":yyss7u" />


                  <h3
                    className="text-2xl headline-futuristic text-nasa-white tracking-wider"
                    data-oid="rh0r7ry">

                    MISSION CONTROL
                  </h3>
                  <Zap
                    className="w-8 h-8 text-plasma-purple animate-pulse"
                    data-oid="_o09wxt" />

                </div>

                <div className="grid md:grid-cols-2 gap-6" data-oid="z-_mnmu">
                  <div className="relative" data-oid="kv3.u5o">
                    <Calendar
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-electric-blue z-10"
                      data-oid="m5fid5y" />


                    <CosmicInput
                      type="date"
                      placeholder="Select Date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="pl-14 h-14 text-lg"
                      data-oid="1l7.32w" />

                  </div>
                  <div className="relative" data-oid="4tt2.zn">
                    <MapPin
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-electric-blue z-10"
                      data-oid="fgo6vep" />


                    <CosmicInput
                      type="text"
                      placeholder="Enter Location (e.g., New York, NY)"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="pl-14 h-14 text-lg"
                      data-oid="ujxsfw4" />

                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-oid="e22sgyu">

                  <CosmicButton
                    onClick={handleCreateCertificate}
                    size="lg"
                    className="w-full h-16 text-xl launch-mission-btn relative overflow-hidden"
                    disabled={isLoading}
                    data-oid="vatmz.8">

                    {isLoading ?
                    <div
                      className="flex items-center justify-center space-x-3"
                      data-oid="q5ojz_6">

                        <div
                        className="orbital-loader w-6 h-6"
                        data-oid="3ytu3kh">
                      </div>
                        <span className="tech-mono" data-oid="e_l652o">
                          ENGAGING THRUSTERS...
                        </span>
                      </div> :

                    <span
                      className="flex items-center justify-center space-x-3"
                      data-oid="9jjjggo">

                        <Rocket className="w-6 h-6" data-oid="l2226j." />
                        <span
                        className="headline-futuristic"
                        data-oid="mif9y6q">

                          LAUNCH MISSION
                        </span>
                        <Sparkles className="w-6 h-6" data-oid="uymg083" />
                      </span>
                    }
                  </CosmicButton>
                </motion.div>
              </div>
            </GlassPanel>
          </div>
        </motion.div>

        {/* How It Works - 3-Step Process */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="space-y-12"
          data-oid="f801fx6">

          <h2
            className="text-3xl md:text-4xl headline-futuristic text-nasa-white"
            data-oid="n4tttft">

            Mission Protocol
          </h2>

          <div
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            data-oid="w-ax1jb">

            {[
            {
              step: "01",
              title: "Select Your Moment",
              description:
              "Choose the date and location of your special moment - birth, wedding, graduation, or any significant event",
              icon: Calendar,
              color: "electric-blue"
            },
            {
              step: "02",
              title: "NASA Data Processing",
              description:
              "Our system calculates exact planetary positions using real NASA data and astronomical algorithms",
              icon: Zap,
              color: "plasma-purple"
            },
            {
              step: "03",
              title: "Cosmic Certificate",
              description:
              "Receive your personalized space certificate with optional NFT minting on Polygon network",
              icon: Sparkles,
              color: "warning-orange"
            }].
            map((item, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 + index * 0.2 }}
              data-oid="fm6em2h">

                <GlassPanel
                className="text-center h-full p-8 group"
                data-oid="nwuzdx2">

                  <div
                  className={`w-16 h-16 mx-auto mb-6 rounded-full bg-${item.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform`}
                  data-oid="n_7i699">

                    <item.icon
                    className={`w-8 h-8 text-${item.color}`}
                    data-oid="l-23u9p" />

                  </div>
                  <div
                  className="text-4xl headline-futuristic text-electric-blue mb-4 font-black"
                  data-oid="nh5qo21">

                    {item.step}
                  </div>
                  <h4
                  className="text-xl headline-futuristic text-nasa-white mb-4"
                  data-oid="5ed6mhe">

                    {item.title}
                  </h4>
                  <p
                  className="body-premium text-titanium-silver text-sm leading-relaxed"
                  data-oid="zkh6z.n">

                    {item.description}
                  </p>
                </GlassPanel>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="space-y-8"
          data-oid="o_44s27">

          <p
            className="text-xl body-premium text-titanium-silver"
            data-oid="evaogsa">

            Join thousands of space explorers who've captured their cosmic
            moments
          </p>
          <div
            className="flex flex-wrap justify-center gap-6"
            data-oid="oqq_qfe">

            <CosmicButton variant="secondary" size="lg" data-oid="yphc3-q">
              <span className="flex items-center space-x-2" data-oid="::l6i9f">
                <Sparkles className="w-5 h-5" data-oid="qkb.:f:" />
                <span data-oid="yspahgd">View Gallery</span>
              </span>
            </CosmicButton>
            <CosmicButton variant="plasma" size="lg" data-oid="3o.wyj4">
              <span className="flex items-center space-x-2" data-oid="nuxd_9d">
                <Rocket className="w-5 h-5" data-oid="4q_w-jp" />
                <span data-oid="9js:jaw">Mission Packages</span>
              </span>
            </CosmicButton>
          </div>
        </motion.div>
      </div>
    </section>);

}