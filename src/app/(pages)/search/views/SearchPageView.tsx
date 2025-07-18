/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { NAVBAR_HEIGHT } from "@/lib/constants";
import { useAppDispatch } from "@/state/redux";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { cleanParams } from "@/lib/utils";
import { setFilters } from "@/state";
import FiltersBar from "../components/FiltersBar";
import Map from "../components/Map";
import Listings from "../components/Listings";
import { MapPin, List, Filter, Search } from "lucide-react";

const SearchPageView = () => {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const initialFilters = Array.from(searchParams.entries()).reduce(
      (acc: any, [key, value]) => {
        if (key === "priceRange" || key === "squareFeet") {
          acc[key] = value.split(",").map((v) => (v === "" ? null : Number(v)));
        } else if (key === "coordinates") {
          acc[key] = value.split(",").map(Number);
        } else {
          acc[key] = value === "any" ? null : value;
        }
        return acc;
      },
      {}
    );

    const cleanedFilters = cleanParams(initialFilters);
    dispatch(setFilters(cleanedFilters));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="w-full h-full bg-background">
      {/* Search Header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Search className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  Kết quả tìm kiếm
                </h1>
                <p className="text-sm text-muted-foreground">
                  Tìm thấy bất động sản phù hợp với bạn
                </p>
              </div>
            </div>

            {/* View Toggle - Mobile */}
            <div className="flex md:hidden items-center gap-2">
              <button className="p-2 bg-accent hover:bg-accent/80 rounded-lg transition-colors">
                <List className="w-5 h-5 text-accent-foreground" />
              </button>
              <button className="p-2 bg-accent hover:bg-accent/80 rounded-lg transition-colors">
                <MapPin className="w-5 h-5 text-accent-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col"
        style={{
          height: `calc(100vh - ${NAVBAR_HEIGHT}px)`, // Subtract header height
        }}
      >
        {/* Filters Bar */}
        <div className="py-4 border-b border-border bg-background sticky top-10 z-20">
          <FiltersBar />
        </div>

        {/* Search Results Layout */}
        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden gap-4 py-4">
          {/* Map Section */}
          <div className="lg:flex-1 h-64 lg:h-full bg-card rounded-xl border border-border shadow-sm overflow-hidden relative">
            {/* Map Header */}
            <div className="absolute top-4 left-4 z-10 bg-background/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md border border-border">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Bản đồ khu vực
                </span>
              </div>
            </div>

            {/* Map Controls */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
              <button className="p-2 bg-background/95 backdrop-blur-sm hover:bg-accent rounded-lg shadow-md border border-border transition-colors">
                <Filter className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <Map />
          </div>

          {/* Listings Section */}
          <div className="lg:w-96 xl:w-[28rem] flex flex-col bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            {/* Listings Header */}
            <div className="p-4 border-b border-border bg-background/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <List className="w-5 h-5 text-primary" />
                  <h2 className="font-semibold text-foreground">
                    Danh sách bất động sản
                  </h2>
                </div>
                <div className="text-sm text-muted-foreground">
                  Sắp xếp theo giá
                </div>
              </div>
            </div>

            {/* Listings Content */}
            <div className="flex-1 overflow-y-auto">
              <Listings />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border p-4 z-20">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-accent transition-colors">
            <List className="w-5 h-5 text-primary" />
            <span className="text-xs text-muted-foreground">Danh sách</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-accent transition-colors">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Bản đồ</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-accent transition-colors">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Bộ lọc</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchPageView;
