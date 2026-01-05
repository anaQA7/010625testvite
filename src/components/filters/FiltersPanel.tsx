import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";

interface FiltersState {
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
  houseRules: string[];
}

interface FiltersPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FiltersState;
  onFiltersChange: (filters: FiltersState) => void;
}

const propertyTypes = [
  "House", "Apartment", "Guesthouse", "Hotel", "Villa", "Cabin"
];

const amenities = [
  "WiFi", "Kitchen", "Free parking", "Washer", "Air conditioning", 
  "Dedicated workspace", "Pool", "Hot tub", "Pet friendly"
];

const houseRules = [
  "Instant Book", "Self check-in", "Pets allowed", "Smoking allowed"
];

export default function FiltersPanel({ isOpen, onClose, filters, onFiltersChange }: FiltersPanelProps) {
  const handlePriceChange = (value: number[]) => {
    onFiltersChange({
      ...filters,
      priceRange: [value[0], value[1]],
    });
  };

  const togglePropertyType = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter((t) => t !== type)
      : [...filters.propertyTypes, type];
    onFiltersChange({ ...filters, propertyTypes: newTypes });
  };

  const toggleAmenity = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onFiltersChange({ ...filters, amenities: newAmenities });
  };

  const toggleHouseRule = (rule: string) => {
    const newRules = filters.houseRules.includes(rule)
      ? filters.houseRules.filter((r) => r !== rule)
      : [...filters.houseRules, rule];
    onFiltersChange({ ...filters, houseRules: newRules });
  };

  const clearAll = () => {
    onFiltersChange({
      priceRange: [0, 1000],
      propertyTypes: [],
      amenities: [],
      houseRules: [],
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-50"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-white rounded-b-2xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="h-5 w-5" />
              </button>
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={clearAll} className="text-sm font-semibold underline hover:text-[#717171] transition-colors">
                Clear all
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">
              {/* Price Range */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Price range</h3>
                <p className="text-sm text-[#717171] mb-4">Nightly prices before fees and taxes</p>
                <Slider
                  value={filters.priceRange}
                  onValueChange={handlePriceChange}
                  max={1000}
                  step={10}
                  className="mb-4"
                />
                <div className="flex items-center gap-4">
                  <div className="flex-1 border border-gray-300 rounded-lg px-4 py-3">
                    <div className="text-xs text-[#717171] mb-1">Minimum</div>
                    <div className="font-semibold">${filters.priceRange[0]}</div>
                  </div>
                  <div className="text-[#717171]">-</div>
                  <div className="flex-1 border border-gray-300 rounded-lg px-4 py-3">
                    <div className="text-xs text-[#717171] mb-1">Maximum</div>
                    <div className="font-semibold">${filters.priceRange[1]}</div>
                  </div>
                </div>
              </div>

              {/* Property Type */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Property type</h3>
                <div className="grid grid-cols-2 gap-3">
                  {propertyTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => togglePropertyType(type)}
                      className={`border rounded-xl px-4 py-3 text-left transition-all ${
                        filters.propertyTypes.includes(type)
                          ? "border-[#222222] bg-gray-50"
                          : "border-gray-300 hover:border-gray-900"
                      }`}
                    >
                      <span className="font-semibold text-sm">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Amenities</h3>
                <div className="space-y-4">
                  {amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center justify-between">
                      <label htmlFor={amenity} className="text-base cursor-pointer">
                        {amenity}
                      </label>
                      <Checkbox
                        id={amenity}
                        checked={filters.amenities.includes(amenity)}
                        onCheckedChange={() => toggleAmenity(amenity)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* House Rules */}
              <div>
                <h3 className="text-xl font-semibold mb-4">House rules</h3>
                <div className="space-y-4">
                  {houseRules.map((rule) => (
                    <div key={rule} className="flex items-center justify-between">
                      <label htmlFor={rule} className="text-base cursor-pointer">
                        {rule}
                      </label>
                      <Checkbox
                        id={rule}
                        checked={filters.houseRules.includes(rule)}
                        onCheckedChange={() => toggleHouseRule(rule)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between">
              <button onClick={clearAll} className="text-sm font-semibold underline hover:text-[#717171] transition-colors">
                Clear all
              </button>
              <Button
                onClick={onClose}
                className="bg-[#222222] hover:bg-[#222222]/90 text-white px-8 rounded-lg"
              >
                Show results
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
