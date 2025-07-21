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
    <div className="w-full h-full mb-55 bg-background">
      {/* Search Header */}
      <div className="border-b shadow-sm bg-card border-border">
        <div className="max-w-full px-4 py-4 mx-auto sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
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
            <div className="flex items-center gap-2 md:hidden">
              <button className="p-2 transition-colors rounded-lg bg-accent hover:bg-accent/80">
                <List className="w-5 h-5 text-accent-foreground" />
              </button>
              <button className="p-2 transition-colors rounded-lg bg-accent hover:bg-accent/80">
                <MapPin className="w-5 h-5 text-accent-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="flex flex-col w-full px-4 mx-auto sm:px-6 lg:px-8"
        style={{
          height: `calc(100vh - ${NAVBAR_HEIGHT}px)`, // Subtract header height
        }}
      >
        {/* Filters Bar */}
        <div className="sticky z-20 py-4 border-b border-border bg-background top-10">
          <FiltersBar />
        </div>

        {/* Search Results Layout */}
        <div className="flex flex-col h-full gap-4 py-4 lg:flex-row">
          {/* Map Section */}
          <div className="relative min-h-[300px] overflow-hidden border shadow-sm lg:flex-1 lg:h-full bg-card rounded-xl border-border">
            {/* Map Header */}
            <div className="absolute z-10 hidden px-3 py-2 border rounded-lg shadow-md md:block top-4 left-4 bg-background/95 backdrop-blur-sm border-border">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Bản đồ khu vực
                </span>
              </div>
            </div>

            {/* Map Controls */}
            <div className="absolute z-10 flex-col hidden gap-2 md:flex top-4 right-4">
              <button className="p-2 transition-colors border rounded-lg shadow-md bg-background/95 backdrop-blur-sm hover:bg-accent border-border">
                <Filter className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <Map />
          </div>

          {/* Listings Section */}
          <div className="flex flex-col bg-card rounded-xl border border-border shadow-sm overflow-hidden w-full lg:w-96 xl:w-[28rem]">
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
      <div className="fixed bottom-0 left-0 right-0 z-20 p-4 border-t lg:hidden bg-background/95 backdrop-blur-sm border-border">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 p-2 transition-colors rounded-lg hover:bg-accent">
            <List className="w-5 h-5 text-primary" />
            <span className="text-xs text-muted-foreground">Danh sách</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 transition-colors rounded-lg hover:bg-accent">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Bản đồ</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 transition-colors rounded-lg hover:bg-accent">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Bộ lọc</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchPageView;
