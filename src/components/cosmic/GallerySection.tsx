"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Star,
  Calendar,
  MapPin,
  Heart,
  Sparkles,
  Eye,
  Share2,
  Download } from
"lucide-react";
import GlassPanel from "../ui/GlassPanel";
import CosmicButton from "../ui/CosmicButton";

interface Certificate {
  id: number;
  title: string;
  date: string;
  location: string;
  type: "birth" | "wedding" | "graduation" | "anniversary";
  preview: string;
  stars: number;
  description: string;
  planetaryHighlight: string;
}

const sampleCertificates: Certificate[] = [
{
  id: 1,
  title: "Sarah's Birth Moment",
  date: "March 15, 1995",
  location: "New York, NY",
  type: "birth",
  preview: "🌟 Mars in Aries, Venus in Pisces",
  stars: 5,
  description: "A cosmic welcome to Earth during a rare planetary alignment",
  planetaryHighlight:
  "Mars was ascending in Aries, bringing warrior energy to this new soul"
},
{
  id: 2,
  title: "Wedding Day Magic",
  date: "June 21, 2023",
  location: "Paris, France",
  type: "wedding",
  preview: "💫 Jupiter aligned with Venus",
  stars: 5,
  description: "Two hearts united under the blessing of the love planets",
  planetaryHighlight:
  "Jupiter and Venus formed a perfect conjunction, symbolizing eternal love"
},
{
  id: 3,
  title: "Graduation Achievement",
  date: "May 12, 2022",
  location: "Boston, MA",
  type: "graduation",
  preview: "🚀 Mercury in Gemini ascendant",
  stars: 4,
  description: "Academic triumph celebrated with cosmic wisdom",
  planetaryHighlight:
  "Mercury in Gemini brought enhanced communication and learning"
},
{
  id: 4,
  title: "10th Anniversary",
  date: "August 8, 2024",
  location: "Tokyo, Japan",
  type: "anniversary",
  preview: "✨ Rare planetary alignment",
  stars: 5,
  description: "A decade of love marked by celestial celebration",
  planetaryHighlight:
  "Five planets aligned in a rare cosmic dance of harmony"
},
{
  id: 5,
  title: "First Steps",
  date: "September 3, 2021",
  location: "London, UK",
  type: "birth",
  preview: "🌙 Moon in Cancer, nurturing energy",
  stars: 5,
  description: "A child's first steps under protective lunar influence",
  planetaryHighlight:
  "The Moon in Cancer provided nurturing, protective energy"
},
{
  id: 6,
  title: "Golden Anniversary",
  date: "October 14, 1973",
  location: "San Francisco, CA",
  type: "anniversary",
  preview: "💍 Saturn return blessing",
  stars: 5,
  description: "50 years of marriage blessed by Saturn's wisdom",
  planetaryHighlight:
  "Saturn's return brought stability and enduring commitment"
}];


const typeIcons = {
  birth: "👶",
  wedding: "💍",
  graduation: "🎓",
  anniversary: "💕"
};

const typeColors = {
  birth: "from-electric-blue to-plasma-purple",
  wedding: "from-plasma-purple to-warning-orange",
  graduation: "from-warning-orange to-electric-blue",
  anniversary: "from-electric-blue to-plasma-purple"
};

const typeLabels = {
  birth: "Birth Moments",
  wedding: "Weddings",
  graduation: "Graduations",
  anniversary: "Anniversaries"
};

export default function GallerySection() {
  const [filter, setFilter] = useState<string>("all");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const filteredCertificates =
  filter === "all" ?
  sampleCertificates :
  sampleCertificates.filter((cert) => cert.type === filter);

  const filters = [
  { key: "all", label: "All Moments", icon: Sparkles },
  { key: "birth", label: "Births", icon: Star },
  { key: "wedding", label: "Weddings", icon: Heart },
  { key: "graduation", label: "Graduations", icon: Star },
  { key: "anniversary", label: "Anniversaries", icon: Heart }];


  return (
    <section id="gallery" className="py-24 px-4" data-oid="bsv_rji">
      <div className="max-w-7xl mx-auto" data-oid="dg1krn1">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          data-oid=":u7_1kz">

          <h2
            className="text-5xl md:text-6xl headline-futuristic text-nasa-white mb-8"
            data-oid="45k.a::">

            Witness the Universe
          </h2>
          <p
            className="text-xl body-premium text-titanium-silver max-w-3xl mx-auto leading-relaxed mb-4"
            data-oid="8nj.4et">

            Explore moments from other cosmic travelers. Every certificate tells
            a unique galactic story.
          </p>
          <p
            className="body-premium text-electric-blue max-w-2xl mx-auto leading-relaxed"
            data-oid="ar-fype">

            Each one a testament to a unique journey, captured at the exact
            moment it unfolded. Share yours and inspire the next generation of
            cosmic explorers.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          data-oid="psgh6-a">

          {filters.map((filterItem) =>
          <motion.div
            key={filterItem.key}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-oid="-ppoymc">

              <CosmicButton
              onClick={() => setFilter(filterItem.key)}
              variant={filter === filterItem.key ? "primary" : "secondary"}
              size="md"
              className="flex items-center space-x-2"
              data-oid="k.axmxb">

                <filterItem.icon className="w-5 h-5" data-oid="9gqtan3" />
                <span
                className="headline-futuristic text-sm"
                data-oid="isrqd65">

                  {filterItem.label}
                </span>
              </CosmicButton>
            </motion.div>
          )}
        </motion.div>

        {/* Certificate Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          layout
          data-oid="bvledmw">

          {filteredCertificates.map((certificate, index) =>
          <motion.div
            key={certificate.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onHoverStart={() => setHoveredCard(certificate.id)}
            onHoverEnd={() => setHoveredCard(null)}
            data-oid="y3gkk4l">

              <GlassPanel
              className="h-full cursor-pointer group overflow-hidden"
              data-oid="u9yzyap">

                <div className="space-y-6" data-oid="pqtz-jw">
                  {/* Certificate Preview */}
                  <div
                  className={`h-48 rounded-xl bg-gradient-to-br ${typeColors[certificate.type]} p-6 flex flex-col items-center justify-center relative overflow-hidden certificate-preview`}
                  data-oid="0c7-9.5">

                    <div
                    className="text-6xl mb-2 z-10 relative"
                    data-oid="igj:lvc">

                      {typeIcons[certificate.type]}
                    </div>

                    <div
                    className="text-center z-10 relative"
                    data-oid="2ymhakl">

                      <div
                      className="text-lg headline-futuristic text-nasa-white mb-1"
                      data-oid="1v9l8kx">

                        {typeLabels[certificate.type]}
                      </div>
                      <div
                      className="tech-mono text-sm text-nasa-white/80"
                      data-oid="w:5x17o">

                        {certificate.planetaryHighlight}
                      </div>
                    </div>

                    <div
                    className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all duration-500"
                    data-oid="z_fuhbc" />


                    {hoveredCard === certificate.id &&
                  <motion.div
                    className="absolute inset-0 bg-electric-blue/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    data-oid="4hluo17" />

                  }

                    {/* Hover Actions */}
                    {hoveredCard === certificate.id &&
                  <motion.div
                    className="absolute top-4 right-4 flex space-x-2 z-20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    data-oid="tq76_:f">

                        <button
                      className="p-2 bg-black/50 rounded-full text-nasa-white hover:bg-electric-blue/50 transition-colors"
                      data-oid="7.u1:04">

                          <Eye className="w-4 h-4" data-oid="gqi0:hz" />
                        </button>
                        <button
                      className="p-2 bg-black/50 rounded-full text-nasa-white hover:bg-electric-blue/50 transition-colors"
                      data-oid="0nou1xy">

                          <Share2 className="w-4 h-4" data-oid="2os.yar" />
                        </button>
                      </motion.div>
                  }
                  </div>

                  {/* Certificate Info */}
                  <div className="space-y-4" data-oid="yno852l">
                    <h3
                    className="headline-futuristic text-nasa-white text-xl font-bold"
                    data-oid="c_grlju">

                      {certificate.title}
                    </h3>

                    <p
                    className="body-premium text-titanium-silver text-sm leading-relaxed"
                    data-oid="_u9_:61">

                      {certificate.description}
                    </p>

                    <div className="space-y-3 text-sm" data-oid="l_qcufo">
                      <div
                      className="flex items-center space-x-3 text-titanium-silver"
                      data-oid="aqmhijq">

                        <Calendar
                        className="w-4 h-4 text-electric-blue"
                        data-oid="pty_jq3" />

                        <span className="tech-mono" data-oid="imo-eyw">
                          {certificate.date}
                        </span>
                      </div>
                      <div
                      className="flex items-center space-x-3 text-titanium-silver"
                      data-oid="25p4kho">

                        <MapPin
                        className="w-4 h-4 text-electric-blue"
                        data-oid="nt398ii" />

                        <span className="tech-mono" data-oid="j4cz.ae">
                          {certificate.location}
                        </span>
                      </div>
                    </div>

                    <div
                    className="p-3 bg-electric-blue/10 rounded-lg border border-electric-blue/20"
                    data-oid=".zgv-r3">

                      <p
                      className="tech-mono text-electric-blue text-sm"
                      data-oid="lx.p.hi">

                        {certificate.preview}
                      </p>
                    </div>

                    {/* Star Rating */}
                    <div
                    className="flex items-center justify-between"
                    data-oid="eaw5xq6">

                      <div
                      className="flex items-center space-x-1"
                      data-oid="grtgz8c">

                        {[...Array(5)].map((_, i) =>
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                        i < certificate.stars ?
                        "text-warning-orange fill-current" :
                        "text-cosmic-gray"}`
                        }
                        data-oid=".z7uz9c" />

                      )}
                      </div>

                      <motion.button
                      className="tech-mono text-xs text-electric-blue hover:text-nasa-white transition-colors"
                      whileHover={{ scale: 1.05 }}
                      data-oid="b4.6:8c">

                        View Details →
                      </motion.button>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          )}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center space-y-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          data-oid="4gsplr-">

          <div
            className="holographic-border max-w-2xl mx-auto"
            data-oid="px2z--u">

            <GlassPanel className="p-8" data-oid="t--x8nv">
              <h3
                className="text-2xl headline-futuristic text-nasa-white mb-4"
                data-oid=".:dxcqv">

                Share Your Cosmic Story
              </h3>
              <p
                className="body-premium text-titanium-silver mb-6 leading-relaxed"
                data-oid="d3onhgl">

                Have a certificate? Share your story with the cosmos and inspire
                others to capture their special moments.
              </p>
              <div
                className="flex flex-wrap justify-center gap-4"
                data-oid="64wst2p">

                <CosmicButton variant="secondary" size="lg" data-oid=":be.oul">
                  <span
                    className="flex items-center space-x-2"
                    data-oid="8lj-v5l">

                    <Share2 className="w-5 h-5" data-oid="xjd9mby" />
                    <span data-oid="kzd3w-e">#CosmicTime</span>
                  </span>
                </CosmicButton>
                <CosmicButton variant="plasma" size="lg" data-oid="o2g2032">
                  <span
                    className="flex items-center space-x-2"
                    data-oid=".u8cv.2">

                    <Sparkles className="w-5 h-5" data-oid="21eudy7" />
                    <span data-oid="p_ofhr2">Create Your Certificate</span>
                  </span>
                </CosmicButton>
              </div>
            </GlassPanel>
          </div>
        </motion.div>
      </div>
    </section>);

}