import { Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface MapToggleProps {
  isMapView: boolean;
  onToggle: () => void;
}

export default function MapToggle({ isMapView, onToggle }: MapToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
    >
      <Button
        onClick={onToggle}
        className="bg-[#222222] hover:bg-[#222222]/90 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 font-semibold"
      >
        <Map className="h-4 w-4" />
        <span>{isMapView ? "Show list" : "Show map"}</span>
      </Button>
    </motion.div>
  );
}
