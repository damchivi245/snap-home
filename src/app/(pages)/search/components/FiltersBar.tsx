"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { type FiltersState, setFilters, setViewMode } from "@/state";
import { useAppSelector } from "@/state/redux";
import { usePathname, useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { debounce } from "lodash";
import { cleanParams, cn, formatPriceValue } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Grid,
  List,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  MapPin,
  DollarSign,
  Bed,
  Bath,
  Home,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { PropertyTypeIcons } from "@/lib/constants";

const FiltersBar = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const filters = useAppSelector((state) => state.global.filters);
  const viewMode = useAppSelector((state) => state.global.viewMode);

  const [searchInput, setSearchInput] = useState(filters.location);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const updateURL = debounce((newFilters: FiltersState) => {
    const cleanFilters = cleanParams(newFilters);
    const updatedSearchParams = new URLSearchParams();
    Object.entries(cleanFilters).forEach(([key, value]) => {
      updatedSearchParams.set(
        key,
        Array.isArray(value) ? value.join(",") : value.toString()
      );
    });
    router.push(`${pathname}?${updatedSearchParams.toString()}`);
  }, 300);

  const handleFilterChange = (
    key: string,
    value: any,
    isMin: boolean | null
  ) => {
    let newValue = value;
    if (key === "priceRange" || key === "squareFeet") {
      const currentArrayRange = [...filters[key]];
      if (isMin !== null) {
        const index = isMin ? 0 : 1;
        currentArrayRange[index] = value === "any" ? null : Number(value);
      }
      newValue = currentArrayRange;
    } else if (key === "coordinates") {
      newValue = value === "any" ? [0, 0] : value.map(Number);
    } else {
      newValue = value === "any" ? "any" : value;
    }

    const newFilters = { ...filters, [key]: newValue };
    dispatch(setFilters(newFilters));
    updateURL(newFilters);
  };

  const handleLocationSearch = async () => {
    if (!searchInput.trim()) return;

    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          searchInput
        )}.json?language=vi&fuzzyMatch=true&country=VN&access_token=${
          process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
        }&fuzzyMatch=true`
      );
      const data = await response.json();
      if (data.features && data.features.length > 0) {
        const [lng, lat] = data.features[0].center;
        dispatch(
          setFilters({
            ...filters,
            location: searchInput,
            coordinates: [lng, lat],
          })
        );
      }
    } catch (err) {
      console.error("Error search location:", err);
    }
  };
  const handleClearFilters = () => {
    const defaultFilters = {
      beds: "any",
      baths: "any",
      propertyType: "any",
    };

    dispatch(setFilters(defaultFilters));
    // updateURL(defaultFilters);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLocationSearch();
    }
  };
  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.location && filters.location !== "") count++;
    if (filters.priceRange[0] !== null || filters.priceRange[1] !== null)
      count++;
    if (filters.beds !== "any") count++;
    if (filters.baths !== "any") count++;
    if (filters.propertyType !== "any") count++;
    return count;
  };

  return (
    <div className="w-full ">
      <div className=" mx-auto px-4 py-4">
        {/* Mobile Layout */}
        <div className="block lg:hidden space-y-4">
          {/* Top Row - Search and View Toggle */}
          <div className="flex items-center gap-3">
            {/* Search Location */}
            <div className="flex-1 relative">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search location..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10 pr-12 h-11 rounded-xl border-gray-300 focus:border-primary-500 focus:ring-primary-500"
                />
                <Button
                  onClick={handleLocationSearch}
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-9 w-9 p-0 rounded-lg"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex border border-gray-300 rounded-xl overflow-hidden">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "px-3 py-2 rounded-none hover:bg-primary/50",
                  viewMode === "list"
                    ? "bg-primary text-white hover:bg-primary-500"
                    : "text-gray-600"
                )}
                onClick={() => dispatch(setViewMode("list"))}
              >
                <List className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "px-3 py-2 rounded-none hover:bg-primary/50",
                  viewMode === "grid"
                    ? "bg-primary text-white hover:bg-primary-500"
                    : "text-gray-600"
                )}
                onClick={() => dispatch(setViewMode("grid"))}
              >
                <Grid className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Collapsible Filters */}
          <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
            <CollapsibleTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-between h-11 rounded-xl border-gray-300 bg-transparent"
              >
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <span>Filters</span>
                  {getActiveFiltersCount() > 0 && (
                    <span className="bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
                      {getActiveFiltersCount()}
                    </span>
                  )}
                </div>
                {isFiltersOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 mt-4">
              <Card>
                <CardContent className="p-4 space-y-4">
                  {/* Price Range */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <DollarSign className="w-4 h-4" />
                      <span>Price Range</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Select
                        value={filters.priceRange[0]?.toString() || "any"}
                        onValueChange={(value) =>
                          handleFilterChange("priceRange", value, true)
                        }
                      >
                        <SelectTrigger className="rounded-lg">
                          <SelectValue placeholder="Min">
                            {formatPriceValue(filters.priceRange[0], true)}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">No Min</SelectItem>
                          {[500, 1000, 1500, 2000, 3000, 5000, 10000].map(
                            (price) => (
                              <SelectItem key={price} value={price.toString()}>
                                ${price.toLocaleString()}+
                              </SelectItem>
                            )
                          )}
                        </SelectContent>
                      </Select>
                      <Select
                        value={filters.priceRange[1]?.toString() || "any"}
                        onValueChange={(value) =>
                          handleFilterChange("priceRange", value, false)
                        }
                      >
                        <SelectTrigger className="rounded-lg">
                          <SelectValue placeholder="Max">
                            {formatPriceValue(filters.priceRange[1], false)}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">No Max</SelectItem>
                          {[1000, 2000, 3000, 5000, 10000, 15000].map(
                            (price) => (
                              <SelectItem key={price} value={price.toString()}>
                                ${price.toLocaleString()}
                              </SelectItem>
                            )
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Beds and Baths */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <Bed className="w-4 h-4" />
                        <span>Beds</span>
                      </div>
                      <Select
                        value={filters.beds}
                        onValueChange={(value) =>
                          handleFilterChange("beds", value, null)
                        }
                      >
                        <SelectTrigger className="rounded-lg">
                          <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any</SelectItem>
                          <SelectItem value="1">1+ bed</SelectItem>
                          <SelectItem value="2">2+ beds</SelectItem>
                          <SelectItem value="3">3+ beds</SelectItem>
                          <SelectItem value="4">4+ beds</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <Bath className="w-4 h-4" />
                        <span>Baths</span>
                      </div>
                      <Select
                        value={filters.baths}
                        onValueChange={(value) =>
                          handleFilterChange("baths", value, null)
                        }
                      >
                        <SelectTrigger className="rounded-lg">
                          <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any</SelectItem>
                          <SelectItem value="1">1+ bath</SelectItem>
                          <SelectItem value="2">2+ baths</SelectItem>
                          <SelectItem value="3">3+ baths</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Property Type */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <Home className="w-4 h-4" />
                      <span>Property Type</span>
                    </div>
                    <Select
                      value={filters.propertyType || "any"}
                      onValueChange={(value) =>
                        handleFilterChange("propertyType", value, null)
                      }
                    >
                      <SelectTrigger className="rounded-lg">
                        <SelectValue placeholder="Any Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any Type</SelectItem>
                        {Object.entries(PropertyTypeIcons).map(
                          ([type, Icon]) => (
                            <SelectItem key={type} value={type}>
                              <div className="flex items-center">
                                <Icon className="w-4 h-4 mr-2" />
                                <span>{type}</span>
                              </div>
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    className="w-full"
                    variant={"outline"}
                    onClick={handleClearFilters}
                  >
                    Clear
                  </Button>
                </CardContent>
              </Card>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between gap-6 w-full">
          {/* Left Side - Filters */}
          <div className="flex items-center justify-start gap-4 flex-1">
            {/* Search Location */}
            <div className="relative min-w-[280px]">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search location..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10 pr-12 h-11 rounded-xl border-gray-300 focus:border-primary-500 focus:ring-primary-500"
              />
              <Button
                onClick={handleLocationSearch}
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-9 w-9 p-0 rounded-lg"
              >
                <Search className="w-4 h-4" />
              </Button>
            </div>

            {/* Price Range */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <DollarSign className="w-4 h-4" />
                <span className="hidden xl:inline">Price:</span>
              </div>
              <div className="flex gap-1">
                <Select
                  value={filters.priceRange[0]?.toString() || "any"}
                  onValueChange={(value) =>
                    handleFilterChange("priceRange", value, true)
                  }
                >
                  <SelectTrigger className="w-24 h-10 rounded-lg border-gray-300">
                    <SelectValue>
                      {formatPriceValue(filters.priceRange[0], true)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">No Min</SelectItem>
                    {[500, 1000, 1500, 2000, 3000, 5000, 10000].map((price) => (
                      <SelectItem key={price} value={price.toString()}>
                        ${price / 1000}k+
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={filters.priceRange[1]?.toString() || "any"}
                  onValueChange={(value) =>
                    handleFilterChange("priceRange", value, false)
                  }
                >
                  <SelectTrigger className="w-24 h-10 rounded-lg border-gray-300">
                    <SelectValue>
                      {formatPriceValue(filters.priceRange[1], false)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">No Max</SelectItem>
                    {[1000, 2000, 3000, 5000, 10000, 15000].map((price) => (
                      <SelectItem key={price} value={price.toString()}>
                        ${price / 1000}k
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Beds and Baths */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <Select
                  value={filters.beds}
                  onValueChange={(value) =>
                    handleFilterChange("beds", value, null)
                  }
                >
                  <SelectTrigger className="w-28 h-10 rounded-lg border-gray-300">
                    <SelectValue placeholder="Beds" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any beds</SelectItem>
                    <SelectItem value="1">1+ bed</SelectItem>
                    <SelectItem value="2">2+ beds</SelectItem>
                    <SelectItem value="3">3+ beds</SelectItem>
                    <SelectItem value="4">4+ beds</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={filters.baths}
                  onValueChange={(value) =>
                    handleFilterChange("baths", value, null)
                  }
                >
                  <SelectTrigger className="w-28 h-10 rounded-lg border-gray-300">
                    <SelectValue placeholder="Baths" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any baths</SelectItem>
                    <SelectItem value="1">1+ bath</SelectItem>
                    <SelectItem value="2">2+ baths</SelectItem>
                    <SelectItem value="3">3+ baths</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Property Type */}
            <Select
              value={filters.propertyType || "any"}
              onValueChange={(value) =>
                handleFilterChange("propertyType", value, null)
              }
            >
              <SelectTrigger className="w-36 h-10 rounded-lg border-gray-300">
                <SelectValue placeholder="Home Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Type</SelectItem>
                {Object.entries(PropertyTypeIcons).map(([type, Icon]) => (
                  <SelectItem key={type} value={type}>
                    <div className="flex items-center">
                      <Icon className="w-4 h-4 mr-2" />
                      <span>{type}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant={"outline"} onClick={handleClearFilters}>
              Clear
            </Button>
          </div>

          {/* Right Side - View Mode */}
          <div className="flex items-center gap-4">
            <div className="flex border border-gray-300 rounded-xl overflow-hidden">
              <Button
                variant="ghost"
                className={cn(
                  "px-4 py-2 rounded-none hover:bg-primary/50",
                  viewMode === "list"
                    ? "bg-primary text-primary hover:bg-primary-500"
                    : "text-gray-600"
                )}
                onClick={() => dispatch(setViewMode("list"))}
              >
                <List className="w-4 h-4 mr-2" />
                <span className="hidden xl:inline">List</span>
              </Button>
              <Button
                variant="ghost"
                className={cn(
                  "px-4 py-2 rounded-none hover:bg-primary/50",
                  viewMode === "grid"
                    ? "bg-primary text-white hover:bg-primary-500"
                    : "text-gray-600"
                )}
                onClick={() => dispatch(setViewMode("grid"))}
              >
                <Grid className="w-4 h-4 mr-2" />
                <span className="hidden xl:inline">Grid</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiltersBar;
