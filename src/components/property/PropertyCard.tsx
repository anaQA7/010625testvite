import { useState } from "react";
import { Heart, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: {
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
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <motion.div 
        className="relative"
        animate={{
          y: isHovered ? -4 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {/* Image Carousel */}
        <motion.div 
          className="relative aspect-[4/3] rounded-xl overflow-hidden"
          style={{
            boxShadow: isHovered 
              ? "0 8px 24px rgba(0,0,0,0.12)" 
              : "0 2px 16px rgba(0,0,0,0.08)"
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={property.images[currentImageIndex]}
              alt={property.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Gradient Overlay for Superhost Badge */}
          {property.isSuperhost && (
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/30 to-transparent" />
          )}

          {/* Superhost Badge */}
          {property.isSuperhost && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-xs font-semibold text-[#222222]">Superhost</span>
            </div>
          )}

          {/* Wishlist Heart */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 z-10 group/heart"
          >
            <motion.div
              animate={{ scale: isWishlisted ? [1, 1.2, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className={cn(
                  "h-6 w-6 transition-colors duration-200",
                  isWishlisted
                    ? "fill-airbnb-coral text-airbnb-coral"
                    : "fill-black/20 text-white stroke-2 group-hover/heart:scale-110"
                )}
              />
            </motion.div>
          </button>

          {/* Navigation Arrows */}
          {property.images.length > 1 && isHovered && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-md transition-all z-10"
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-md transition-all z-10"
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </>
          )}

          {/* Dot Indicators */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {property.images.map((_, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-all duration-200",
                    idx === currentImageIndex
                      ? "bg-white w-2"
                      : "bg-white/60"
                  )}
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* Property Info */}
        <div className="mt-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-[#222222] text-base line-clamp-1">
              {property.location}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star className="h-4 w-4 fill-[#222222] text-[#222222]" />
              <span className="text-sm font-semibold text-[#222222]">{property.rating}</span>
              <span className="text-sm text-[#717171]">({property.reviewCount})</span>
            </div>
          </div>
          
          <p className="text-[#717171] text-sm mt-0.5 line-clamp-1">{property.title}</p>
          <p className="text-[#717171] text-sm mt-0.5">{property.dates}</p>
          
          <div className="mt-1">
            <span className="font-bold text-[#222222]">${property.price}</span>
            <span className="text-[#222222] text-sm"> night</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
