"use client";

import { motion } from "framer-motion";
import { Rocket, Mail, Twitter, Instagram, Github, Heart } from "lucide-react";
import GlassPanel from "../ui/GlassPanel";

export default function CosmicFooter() {
  const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Mail, href: "#", label: "Email" }];


  const footerLinks = {
    Product: ["Create Certificate", "Gallery", "Pricing", "NFT Minting"],
    Company: ["About Us", "Mission", "Careers", "Press"],
    Support: ["Help Center", "Contact", "Privacy Policy", "Terms of Service"],
    Resources: ["API Documentation", "NASA Data", "Blog", "Community"]
  };

  return (
    <footer className="relative py-20 px-4 mt-20" data-oid="whirg5s">
      <div className="max-w-7xl mx-auto" data-oid=":6ftw1y">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-oid="9fh-fsp">

          <GlassPanel className="mb-12" data-oid="0-m8frj">
            <div
              className="grid md:grid-cols-2 lg:grid-cols-6 gap-8"
              data-oid="esyoyfv">

              {/* Brand Section */}
              <div className="lg:col-span-2 space-y-4" data-oid="d9wqf4g">
                <div className="flex items-center space-x-2" data-oid="xtcx.19">
                  <Rocket
                    className="w-8 h-8 text-electric-blue"
                    data-oid="a4y5r_4" />

                  <span
                    className="text-2xl font-orbitron font-bold text-nasa-white"
                    data-oid="._t35fc">

                    CosmicTime
                  </span>
                </div>
                <p
                  className="text-titanium-silver font-space text-sm leading-relaxed"
                  data-oid="84uzzz_">

                  Every Moment is a Galactic Journey. Transform your special
                  moments into NASA-grade certificates showing exact planetary
                  positions using real astronomical data.
                </p>
                <div className="flex space-x-4" data-oid="endrmx_">
                  {socialLinks.map((social) =>
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="p-2 rounded-lg bg-space-black/30 text-titanium-silver hover:text-electric-blue hover:bg-electric-blue/10 transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                    data-oid="kek3o2c">

                      <social.icon className="w-5 h-5" data-oid="frg8owd" />
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Footer Links */}
              {Object.entries(footerLinks).map(([category, links]) =>
              <div key={category} className="space-y-4" data-oid="7qfwko6">
                  <h4
                  className="font-orbitron font-semibold text-nasa-white"
                  data-oid="3-ga81x">

                    {category}
                  </h4>
                  <ul className="space-y-2" data-oid="ow_5p3m">
                    {links.map((link) =>
                  <li key={link} data-oid="2k6lcru">
                        <motion.a
                      href="#"
                      className="text-titanium-silver hover:text-electric-blue font-space text-sm transition-colors"
                      whileHover={{ x: 4 }}
                      data-oid="uwn7nee">

                          {link}
                        </motion.a>
                      </li>
                  )}
                  </ul>
                </div>
              )}
            </div>
          </GlassPanel>

          {/* Bottom Bar */}
          <div
            className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-titanium-silver font-space text-sm"
            data-oid="v5w2ruc">

            <div className="flex items-center space-x-2" data-oid="j99rdga">
              <span data-oid=".1y.grt">
                © 2024 CosmicTime. All rights reserved.
              </span>
            </div>
            <div className="flex items-center space-x-2" data-oid="hkiimf6">
              <span data-oid="1zczsdf">Made with</span>
              <Heart
                className="w-4 h-4 text-warning-orange fill-current"
                data-oid="81c-rwy" />

              <span data-oid="s5s-6_k">for space explorers everywhere</span>
            </div>
            <div className="flex items-center space-x-4" data-oid="2i-rk0z">
              <span data-oid=".3g6y9k">Powered by NASA Data</span>
              <div
                className="w-2 h-2 bg-electric-blue rounded-full animate-pulse"
                data-oid="q7:mw9e" />

            </div>
          </div>
        </motion.div>
      </div>
    </footer>);

}