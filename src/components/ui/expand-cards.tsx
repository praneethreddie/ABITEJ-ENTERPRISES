"use client";

import { useState } from "react";
import {
  Sprout,
  Flower2,
  Droplets,
  TreePine,
  Scissors,
  Trees,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ServiceCard {
  title: string;
  desc: string;
  image: string;
  icon: LucideIcon;
}

const serviceCards: ServiceCard[] = [
  {
    title: "Landscape Development",
    desc: "End-to-end ground engineering — site assessment, soil prep, land grading & installation.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
    icon: Sprout,
  },
  {
    title: "Garden Design & Planting",
    desc: "Custom designs from traditional Indian gardens to lush tropical retreats.",
    image:
      "https://www.gardendesign.com/pictures/images/600x600Max/shade-garden-pictures_754/marjorie-harris-designs_7817.jpg",
    icon: Flower2,
  },
  {
    title: "Irrigation & Sprinklers",
    desc: "Smart hydraulic layouts, drip lines & automated sprinkler systems.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    icon: Droplets,
  },
  {
    title: "Plant & Tree Supply",
    desc: "Bulk B2B and residential botanical logistics — native & exotic species.",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80",
    icon: TreePine,
  },
  {
    title: "Lawn Mowing & Maintenance",
    desc: "Scheduled mowing, edge trimming, fertilization & weed control.",
    image:
      "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&q=80",
    icon: Scissors,
  },
  {
    title: "Tree Trimming & Removal",
    desc: "Crown shaping, structural pruning, deadwood removal & stump grinding.",
    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&q=80",
    icon: Trees,
  },
];

const ExpandOnHover = () => {
  const [expandedIndex, setExpandedIndex] = useState(2);

  return (
    <div className="w-full">
      {/* Desktop: horizontal expand cards */}
      <div className="hidden lg:flex w-full items-center justify-center gap-3">
        {serviceCards.map((card, idx) => {
          const isExpanded = idx === expandedIndex;
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="relative cursor-pointer overflow-hidden rounded-3xl transition-all duration-500 ease-in-out"
              style={{
                width: isExpanded ? "36rem" : "7rem",
                height: "28rem",
                flexShrink: 0,
              }}
              onMouseEnter={() => setExpandedIndex(idx)}
            >
              <img
                className="w-full h-full object-cover"
                src={card.image}
                alt={card.title}
              />
              {/* Dark gradient overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: isExpanded
                    ? "linear-gradient(to top, rgba(15,15,20,0.88) 0%, rgba(15,15,20,0.25) 50%, transparent 100%)"
                    : "linear-gradient(to top, rgba(15,15,20,0.75) 0%, rgba(15,15,20,0.3) 100%)",
                }}
              />

              {/* Collapsed state: vertical icon + text */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-end pb-8 transition-opacity duration-300"
                style={{ opacity: isExpanded ? 0 : 1 }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 backdrop-blur-sm"
                  style={{ backgroundColor: "rgba(185,215,122,0.2)" }}
                >
                  <Icon
                    className="w-4.5 h-4.5"
                    style={{ color: "#b9d77a" }}
                  />
                </div>
                <span
                  className="text-[11px] font-medium tracking-wider text-white/90 uppercase"
                  style={{
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                  }}
                >
                  {card.title}
                </span>
              </div>

              {/* Expanded state: full info */}
              <div
                className="absolute bottom-0 left-0 right-0 p-8 transition-all duration-500"
                style={{
                  opacity: isExpanded ? 1 : 0,
                  transform: isExpanded
                    ? "translateY(0)"
                    : "translateY(1.5rem)",
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center backdrop-blur-md"
                    style={{ backgroundColor: "rgba(185,215,122,0.2)" }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: "#b9d77a" }}
                    />
                  </div>
                  <h3 className="font-display text-2xl text-white font-medium">
                    {card.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-white/80 max-w-md">
                  {card.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile/Tablet: stacked cards */}
      <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
        {serviceCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl"
              style={{ height: "18rem" }}
            >
              <img
                className="w-full h-full object-cover"
                src={card.image}
                alt={card.title}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(15,15,20,0.88) 0%, rgba(15,15,20,0.15) 100%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <Icon
                    className="w-5 h-5"
                    style={{ color: "#b9d77a" }}
                  />
                  <h3 className="font-display text-lg text-white font-medium">
                    {card.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-white/70">
                  {card.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExpandOnHover;
