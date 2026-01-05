import { Search, Menu, Globe, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Navigation() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-20">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-airbnb-coral">airbnb</h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <div className="flex items-center border border-gray-300 rounded-full shadow-md hover:shadow-lg transition-shadow duration-200">
                <button className="px-6 py-3 text-sm font-semibold text-[#222222] hover:bg-gray-50 rounded-full transition-colors">
                  Anywhere
                </button>
                <div className="w-px h-6 bg-gray-300"></div>
                <button className="px-6 py-3 text-sm font-semibold text-[#222222] hover:bg-gray-50 transition-colors">
                  Any week
                </button>
                <div className="w-px h-6 bg-gray-300"></div>
                <button className="px-6 py-3 text-sm text-[#717171] hover:bg-gray-50 transition-colors flex-1 text-left">
                  Add guests
                </button>
                <Button
                  size="icon"
                  className="bg-airbnb-coral hover:bg-[#e04e53] text-white rounded-full h-8 w-8 mr-2"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <Button
              variant={"destructive"}
              className="hidden lg:flex text-sm font-semibold text-[#222222] hover:bg-gray-100 rounded-full px-4"
            >
              Airbnb your home
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-gray-100"
            >
              <Globe className="h-4 w-4 text-[#222222]" />
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-3 rounded-full border-gray-300 hover:shadow-md transition-shadow pl-3 pr-2 py-2"
            >
              <Menu className="h-4 w-4 text-[#222222]" />
              <div className="h-7 w-7 bg-gray-600 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
