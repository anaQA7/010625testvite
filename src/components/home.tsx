import { useState, useEffect } from "react";
import Navigation from "./navigation/Navigation";
import FilterToolbar from "./filters/FilterToolbar";
import PropertyGrid from "./property/PropertyGrid";
import FiltersPanel from "./filters/FiltersPanel";
import MapToggle from "./map/MapToggle";
import { mockProperties, generateMoreProperties, Property } from "@/data/mockProperties";

interface FiltersState {
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
  houseRules: string[];
}

function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>("beachfront");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isMapView, setIsMapView] = useState(false);
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState<FiltersState>({
    priceRange: [0, 1000],
    propertyTypes: [],
    amenities: [],
    houseRules: [],
  });

  const ITEMS_PER_PAGE = 12;

  // Filter properties based on category and filters
  useEffect(() => {
    let filtered = [...mockProperties];

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by price
    filtered = filtered.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Add more generated properties if needed
    if (filtered.length < ITEMS_PER_PAGE * 3) {
      const moreProperties = generateMoreProperties(20, filtered.length + 1);
      filtered = [...filtered, ...moreProperties.filter(p => 
        selectedCategory ? p.category === selectedCategory : true
      )];
    }

    setProperties(filtered);
    setDisplayedProperties(filtered.slice(0, ITEMS_PER_PAGE));
    setPage(1);
    setHasMore(filtered.length > ITEMS_PER_PAGE);
  }, [selectedCategory, filters]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    const startIndex = (nextPage - 1) * ITEMS_PER_PAGE;
    const endIndex = nextPage * ITEMS_PER_PAGE;
    const newProperties = properties.slice(startIndex, endIndex);

    if (newProperties.length > 0) {
      setDisplayedProperties(prev => [...prev, ...newProperties]);
      setPage(nextPage);
      setHasMore(endIndex < properties.length);
    } else {
      setHasMore(false);
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category === selectedCategory ? null : category);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] relative">
      <div className="relative z-10">
        <Navigation />
        <FilterToolbar
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          onFiltersClick={() => setIsFiltersOpen(true)}
        />
        <PropertyGrid
          properties={displayedProperties}
          onLoadMore={handleLoadMore}
          hasMore={hasMore}
        />
        <FiltersPanel
          isOpen={isFiltersOpen}
          onClose={() => setIsFiltersOpen(false)}
          filters={filters}
          onFiltersChange={setFilters}
        />
        <MapToggle
          isMapView={isMapView}
          onToggle={() => setIsMapView(!isMapView)}
        />
      </div>
    </div>
  );
}

export default Home;
