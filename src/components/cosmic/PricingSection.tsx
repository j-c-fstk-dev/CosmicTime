"use client";

import { motion } from "framer-motion";
import {
  Check,
  Zap,
  Crown,
  Rocket,
  Star,
  Shield,
  Infinity } from
"lucide-react";
import GlassPanel from "../ui/GlassPanel";
import CosmicButton from "../ui/CosmicButton";

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  icon: any;
  popular?: boolean;
  variant: "primary" | "secondary" | "plasma";
  badge?: string;
}

const pricingTiers: PricingTier[] = [
{
  name: "Digital Explorer",
  price: "$9.99",
  description: "A Cosmic Keepsake for the Modern Age",
  icon: Rocket,
  variant: "secondary",
  features: [
  "High-resolution digital certificate (4K quality)",
  "Real NASA planetary data integration",
  "Personalized cosmic moment capture",
  "Instant email delivery",
  "Social media sharing optimization",
  "Basic customization options",
  "Lifetime digital access",
  "Mobile-optimized viewing"]

},
{
  name: "Physical Voyager",
  price: "$29.99",
  description: "Bring Your Moment Home",
  icon: Zap,
  variant: "primary",
  popular: true,
  badge: "MOST POPULAR",
  features: [
  "Everything in Digital Explorer",
  "Premium quality print (A3/A4 options)",
  "Archival museum-grade paper & inks",
  "Worldwide express shipping",
  "Elegant gift packaging",
  "Advanced customization templates",
  "Multiple format options (PDF, PNG, SVG)",
  "Certificate authentication QR code",
  "30-day money-back guarantee"]

},
{
  name: "Cosmic Commander",
  price: "$79.99",
  description: "The Ultimate Stargazer's Experience",
  icon: Crown,
  variant: "plasma",
  badge: "PREMIUM",
  features: [
  "Everything in Physical Voyager",
  "Museum-quality custom framing",
  "Premium materials (metal, wood options)",
  "NFT minting on Polygon network",
  "Exclusive limited-edition templates",
  "Priority 24/7 mission support",
  "Certificate authenticity blockchain verification",
  "Lifetime digital access & updates",
  "Personalized mission briefing document",
  "Collector's edition packaging"]

}];


export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 px-4" data-oid="u69jdyr">
      <div className="max-w-7xl mx-auto" data-oid="q1hc_20">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          data-oid="ats2ymo">

          <h2
            className="text-5xl md:text-6xl headline-futuristic text-nasa-white mb-8"
            data-oid="gwq7427">

            Unlock Your Cosmic Story
          </h2>
          <p
            className="text-xl body-premium text-titanium-silver max-w-3xl mx-auto leading-relaxed"
            data-oid="io1n.-y">

            From a digital keepsake to a physical masterpiece, our packages are
            designed for every space explorer. Choose your mission level and
            transform your special moments with NASA-grade precision.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div
          className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16"
          data-oid="f12-80:">

          {pricingTiers.map((tier, index) =>
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative"
            data-oid="ua6p_n3">

              {tier.badge &&
            <motion.div
              className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10"
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
              data-oid="n8ikr1x">

                  <div
                className={`px-6 py-2 rounded-full text-xs headline-futuristic font-bold text-nasa-white ${
                tier.popular ?
                "bg-gradient-to-r from-electric-blue to-plasma-purple" :
                "bg-gradient-to-r from-plasma-purple to-warning-orange"}`
                }
                data-oid="gg.av_8">

                    {tier.badge}
                  </div>
                </motion.div>
            }

              <div
              className={tier.popular ? "holographic-border" : ""}
              data-oid="2-y5bhh">

                <GlassPanel
                className={`h-full text-center relative overflow-hidden p-8 ${
                tier.popular ? "border-electric-blue shadow-cosmic" : ""}`
                }
                data-oid="b255gnm">

                  {/* Background Glow for Popular */}
                  {tier.popular &&
                <div
                  className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-plasma-purple/5 pointer-events-none"
                  data-oid="wdwnqzm" />

                }

                  <div className="relative z-10 space-y-8" data-oid="8wgw-g6">
                    {/* Icon */}
                    <div className="flex justify-center" data-oid="c8kn3ux">
                      <motion.div
                      className={`p-6 rounded-full ${
                      tier.variant === "plasma" ?
                      "bg-plasma-purple/20 border-2 border-plasma-purple/30" :
                      tier.variant === "primary" ?
                      "bg-electric-blue/20 border-2 border-electric-blue/30" :
                      "bg-titanium-silver/20 border-2 border-titanium-silver/30"}`
                      }
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      data-oid="fzjipl0">

                        <tier.icon
                        className={`w-10 h-10 ${
                        tier.variant === "plasma" ?
                        "text-plasma-purple" :
                        tier.variant === "primary" ?
                        "text-electric-blue" :
                        "text-titanium-silver"}`
                        }
                        data-oid="i:u0gkm" />

                      </motion.div>
                    </div>

                    {/* Tier Info */}
                    <div data-oid="gyd:ia.">
                      <h3
                      className="text-2xl headline-futuristic text-nasa-white mb-3"
                      data-oid="0l0hp9j">

                        {tier.name}
                      </h3>
                      <p
                      className="body-premium text-titanium-silver text-base mb-6 leading-relaxed"
                      data-oid=":_8j:4v">

                        {tier.description}
                      </p>
                      <div
                      className="text-5xl headline-futuristic text-electric-blue mb-2 font-black"
                      data-oid="y__huro">

                        {tier.price}
                      </div>
                      <div
                      className="tech-mono text-titanium-silver text-sm"
                      data-oid="9.wn360">

                        per certificate
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-4 text-left" data-oid="e6mtxl.">
                      {tier.features.map((feature, featureIndex) =>
                    <motion.div
                      key={featureIndex}
                      className="flex items-start space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * featureIndex }}
                      viewport={{ once: true }}
                      data-oid="jg7bg7j">

                          <Check
                        className="w-5 h-5 text-electric-blue flex-shrink-0 mt-1"
                        data-oid="k4x1jfx" />


                          <span
                        className="body-premium text-titanium-silver text-sm leading-relaxed"
                        data-oid="mf5dn2m">

                            {feature}
                          </span>
                        </motion.div>
                    )}
                    </div>

                    {/* CTA Button */}
                    <div className="pt-6" data-oid="q5ed2lf">
                      <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      data-oid="gxvutn0">

                        <CosmicButton
                        variant={tier.variant}
                        size="lg"
                        className="w-full h-14"
                        data-oid="qhbm6h8">

                          <span
                          className="flex items-center justify-center space-x-2"
                          data-oid="y7yrfyg">

                            {tier.popular ?
                          <Zap className="w-5 h-5" data-oid="vrv7oh4" /> :

                          <Rocket className="w-5 h-5" data-oid="-w5h9gp" />
                          }
                            <span
                            className="headline-futuristic"
                            data-oid="zl0nrz4">

                              {tier.popular ?
                            "START MISSION" :
                            "SELECT PACKAGE"}
                            </span>
                          </span>
                        </CosmicButton>
                      </motion.div>
                    </div>
                  </div>
                </GlassPanel>
              </div>
            </motion.div>
          )}
        </div>

        {/* Trust Indicators */}
        <motion.div
          className="text-center space-y-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          data-oid="gyp5ov3">

          <div
            className="holographic-border max-w-5xl mx-auto"
            data-oid=".cb6sbg">

            <GlassPanel className="p-8" data-oid="1pig.7l">
              <div
                className="grid md:grid-cols-4 gap-8 text-center"
                data-oid="9_lpm7f">

                <div data-oid="a15g1gr">
                  <div className="flex justify-center mb-4" data-oid="a.xgopl">
                    <Shield
                      className="w-12 h-12 text-electric-blue"
                      data-oid="exnt33:" />

                  </div>
                  <div
                    className="text-3xl headline-futuristic text-electric-blue mb-2 font-black"
                    data-oid="3wy-o7j">

                    100%
                  </div>
                  <div
                    className="body-premium text-titanium-silver text-sm"
                    data-oid="l_g9a61">

                    Satisfaction Guarantee
                  </div>
                </div>

                <div data-oid="r5kn1o_">
                  <div className="flex justify-center mb-4" data-oid="st4rn06">
                    <Star
                      className="w-12 h-12 text-warning-orange"
                      data-oid="yuhdfzr" />

                  </div>
                  <div
                    className="text-3xl headline-futuristic text-electric-blue mb-2 font-black"
                    data-oid="11ph949">

                    NASA
                  </div>
                  <div
                    className="body-premium text-titanium-silver text-sm"
                    data-oid="vakw9qz">

                    Verified Data Sources
                  </div>
                </div>

                <div data-oid="3ya1x5k">
                  <div className="flex justify-center mb-4" data-oid="tr-d2fs">
                    <Infinity
                      className="w-12 h-12 text-plasma-purple"
                      data-oid="8h93e8j" />

                  </div>
                  <div
                    className="text-3xl headline-futuristic text-electric-blue mb-2 font-black"
                    data-oid="z-8dbfy">

                    24/7
                  </div>
                  <div
                    className="body-premium text-titanium-silver text-sm"
                    data-oid="nx4ue:e">

                    Mission Support
                  </div>
                </div>

                <div data-oid="y9i3e-t">
                  <div className="flex justify-center mb-4" data-oid="7h6wwk9">
                    <Crown
                      className="w-12 h-12 text-plasma-purple"
                      data-oid="asuzfxo" />

                  </div>
                  <div
                    className="text-3xl headline-futuristic text-electric-blue mb-2 font-black"
                    data-oid="q46wwfs">

                    NFT
                  </div>
                  <div
                    className="body-premium text-titanium-silver text-sm"
                    data-oid="8v38c-x">

                    Polygon Blockchain
                  </div>
                </div>
              </div>
            </GlassPanel>
          </div>

          <div className="space-y-4" data-oid="_ore-n.">
            <p
              className="body-premium text-titanium-silver text-base max-w-3xl mx-auto leading-relaxed"
              data-oid="2wfb0uj">

              All packages include our 30-day money-back guarantee, lifetime
              customer support, and access to our growing community of space
              explorers. Your cosmic journey is backed by scientific precision
              and premium craftsmanship.
            </p>

            <motion.div
              className="flex justify-center"
              whileHover={{ scale: 1.05 }}
              data-oid="3vwu1s1">

              <CosmicButton variant="plasma" size="lg" data-oid="8u-ohi3">
                <span
                  className="flex items-center space-x-2"
                  data-oid="vn6q8_.">

                  <Rocket className="w-5 h-5" data-oid="k9xkc1p" />
                  <span data-oid="428uxm.">Begin Your Cosmic Journey</span>
                </span>
              </CosmicButton>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>);

}