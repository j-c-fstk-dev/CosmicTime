"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, Rocket, Image, DollarSign, Info } from "lucide-react";
import CosmicButton from "../ui/CosmicButton";

export default function CosmicNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
  { name: "Create", icon: Rocket, href: "#create" },
  { name: "Gallery", icon: Image, href: "#gallery" },
  { name: "Pricing", icon: DollarSign, href: "#pricing" },
  { name: "About", icon: Info, href: "#about" }];


  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 hidden md:block transition-all duration-300 ${
        scrolled ? "top-2" : "top-4"}`
        }
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        data-oid="090cw_7">

        <div className="glass-panel px-6 py-3" data-oid="evcow4i">
          <div className="flex items-center space-x-8" data-oid="953a8t0">
            <motion.div
              className="text-xl font-orbitron font-bold text-electric-blue"
              whileHover={{ scale: 1.05 }}
              data-oid="zodtq43">

              CosmicTime
            </motion.div>

            <div className="flex items-center space-x-6" data-oid="jjwxoyr">
              {navItems.map((item) =>
              <motion.a
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 text-titanium-silver hover:text-electric-blue transition-colors font-space text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-oid="tjvzg53">

                  <item.icon className="w-4 h-4" data-oid=".xs8zd1" />
                  <span data-oid=":vhimua">{item.name}</span>
                </motion.a>
              )}
            </div>

            <CosmicButton size="sm" data-oid="pnshdfw">
              Launch Mission
            </CosmicButton>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation */}
      <motion.nav
        className="fixed top-4 right-4 z-50 md:hidden"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        data-oid="o6a6uuk">

        <motion.button
          className="glass-panel p-3 text-electric-blue"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.95 }}
          data-oid="twns1l1">

          {isOpen ?
          <X className="w-6 h-6" data-oid="cd_8out" /> :

          <Menu className="w-6 h-6" data-oid="6-k6899" />
          }
        </motion.button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {isOpen &&
      <motion.div
        className="fixed inset-0 z-40 md:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        data-oid="pirmlt_">

          <div
          className="absolute inset-0 bg-space-black/90 backdrop-blur-lg"
          data-oid="3jhx2sx" />

          <div
          className="relative h-full flex flex-col justify-center items-center space-y-8"
          data-oid="7hjrdj_">

            <motion.div
            className="text-3xl font-orbitron font-bold text-electric-blue mb-8"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
            data-oid="j7harei">

              CosmicTime
            </motion.div>

            {navItems.map((item, index) =>
          <motion.a
            key={item.name}
            href={item.href}
            className="flex items-center space-x-3 text-2xl text-nasa-white hover:text-electric-blue transition-colors font-space"
            onClick={() => setIsOpen(false)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * (index + 1) }}
            whileTap={{ scale: 0.95 }}
            data-oid="k-qpns1">

                <item.icon className="w-6 h-6" data-oid="fw81u.r" />
                <span data-oid="b2p2nh7">{item.name}</span>
              </motion.a>
          )}

            <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            data-oid="_lf6tuf">

              <CosmicButton
              size="lg"
              onClick={() => setIsOpen(false)}
              data-oid="lfuonvc">

                Launch Mission
              </CosmicButton>
            </motion.div>
          </div>
        </motion.div>
      }
    </>);

}