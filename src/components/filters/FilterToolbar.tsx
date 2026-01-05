import { useState } from "react";
import { SlidersHorizontal, Waves, Home, Mountain, TreePine, Palmtree, Castle, Tent, Ship, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const categories = [
  { id: "beachfront", label: "Beachfront", icon: Waves },
  { id: "cabins", label: "Cabins", icon: Home },
  { id: "trending", label: "Trending", icon: Mountain },
  { id: "countryside", label: "Countryside", icon: TreePine },
  { id: "tropical", label: "Tropical", icon: Palmtree },
  { id: "castles", label: "Castles", icon: Castle },
  { id: "camping", label: "Camping", icon: Tent },
  { id: "lakefront", label: "Lakefront", icon: Ship },
  { id: "tiny-homes", label: "Tiny homes", icon: Warehouse },
];

interface FilterToolbarProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string) => void;
  onFiltersClick: () => void;
}

export default function FilterToolbar({ selectedCategory, onCategoryChange, onFiltersClick }: FilterToolbarProps) {
  return (
    <div className="sticky top-20 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-20">
        <div className="flex items-center justify-between py-4">
          {/* Scrollable Categories */}
          <div className="flex-1 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-6">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive = selectedCategory === category.id;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => onCategoryChange(category.id)}
                    className={cn(
                      "flex flex-col items-center gap-2 px-3 py-2 relative transition-all duration-200 flex-shrink-0",
                      isActive 
                        ? "text-[#222222]" 
                        : "text-[#717171] hover:text-[#222222]"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs font-semibold whitespace-nowrap">{category.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeCategory"
                        className="absolute -bottom-4 left-0 right-0 h-0.5 bg-[#222222]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filters Button */}
          <Button
            onClick={onFiltersClick}
            variant="outline"
            className="ml-6 flex items-center gap-2 rounded-xl border-gray-300 hover:border-gray-900 transition-all flex-shrink-0"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="text-sm font-semibold">Filters</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
