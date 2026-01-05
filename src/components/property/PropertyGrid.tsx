import { useEffect, useRef, useState } from "react";
import PropertyCard from "./PropertyCard";
import { motion } from "framer-motion";

interface Property {
  id: string;
  images: string[];
  title: string;
  location: string;
  host: string;
  isSuperhost: boolean;
  rating: number;
  reviewCount: number;
  price: number;
  dates: string;
}

interface PropertyGridProps {
  properties: Property[];
  onLoadMore: () => void;
  hasMore: boolean;
}

export default function PropertyGrid({ properties, onLoadMore, hasMore }: PropertyGridProps) {
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentObserver = observerRef.current;
    if (currentObserver) {
      observer.observe(currentObserver);
    }

    return () => {
      if (currentObserver) {
        observer.unobserve(currentObserver);
      }
    };
  }, [hasMore, onLoadMore]);

  return (
    <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-20 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-6 gap-y-10">
        {properties.map((property, index) => (
          <motion.div
            key={property.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.3,
              delay: index * 0.05
            }}
          >
            <PropertyCard property={property} />
          </motion.div>
        ))}
      </div>

      {/* Infinite Scroll Observer */}
      {hasMore && (
        <div ref={observerRef} className="h-20 flex items-center justify-center mt-8">
          <div className="animate-pulse text-[#717171]">Loading more properties...</div>
        </div>
      )}

      {!hasMore && properties.length > 0 && (
        <div className="text-center text-[#717171] mt-12 mb-8">
          <p className="text-sm">You've reached the end of the results</p>
        </div>
      )}
    </div>
  );
}
