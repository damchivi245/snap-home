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
import { PropertyTypeIcons } from "@/lib/constants"; // Import PropertyTypeIcons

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
      priceRange: [null, null], // Reset price range
      squareFeet: [null, null], // Reset square feet if applicable
      location: "", // Clear location search
      coordinates: [0, 0], // Reset coordinates
    } as FiltersState; // Cast to FiltersState
    dispatch(setFilters(defaultFilters));
    setSearchInput(""); // Clear search input field
    updateURL(defaultFilters);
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
    <div className="w-full">
      <div className="px-4 py-4 mx-auto">
        {/* Mobile Layout */}
        <div className="block space-y-4 lg:hidden">
          {/* Top Row - Search and View Toggle */}
          <div className="flex items-center gap-3">
            {/* Search Location */}
            <div className="relative flex-1">
              <div className="relative">
                <MapPin className="absolute w-4 h-4 transform -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm địa điểm..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10 pr-12 h-11 rounded-xl border-border bg-accent text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/50"
                />
                <Button
                  onClick={handleLocationSearch}
                  size="sm"
                  className="absolute p-0 transform -translate-y-1/2 rounded-lg right-1 top-1/2 h-9 w-9 bg-primary hover:bg-primary-500 text-primary-foreground"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
            {/* View Mode Toggle */}
            <div className="flex overflow-hidden border border-border rounded-xl bg-accent">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "px-3 py-2 rounded-none hover:bg-primary/10",
                  viewMode === "list"
                    ? "bg-primary text-primary-foreground hover:bg-primary-500"
                    : "text-muted-foreground"
                )}
                onClick={() => dispatch(setViewMode("list"))}
              >
                <List className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "px-3 py-2 rounded-none hover:bg-primary/10",
                  viewMode === "grid"
                    ? "bg-primary text-primary-foreground hover:bg-primary-500"
                    : "text-muted-foreground"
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
                className="justify-between w-full h-11 rounded-xl border-border bg-accent text-foreground hover:bg-accent/80"
              >
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-primary" />
                  <span>Bộ lọc</span>
                  {getActiveFiltersCount() > 0 && (
                    <span className="px-2 py-1 text-xs rounded-full bg-primary text-primary-foreground">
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
            <CollapsibleContent className="mt-4 space-y-4">
              <Card className="border shadow-md bg-card border-border">
                <CardContent className="p-4 space-y-4">
                  {/* Price Range */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <DollarSign className="w-4 h-4 text-primary" />
                      <span>Khoảng giá</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Select
                        value={filters.priceRange[0]?.toString() || "any"}
                        onValueChange={(value) =>
                          handleFilterChange("priceRange", value, true)
                        }
                      >
                        <SelectTrigger className="rounded-lg bg-accent border-border text-foreground">
                          <SelectValue placeholder="Tối thiểu">
                            {formatPriceValue(filters.priceRange[0], true)}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="any">
                            Không giới hạn tối thiểu
                          </SelectItem>
                          {[
                            5000000, 10000000, 15000000, 20000000, 30000000,
                            50000000, 100000000,
                          ].map((price) => (
                            <SelectItem key={price} value={price.toString()}>
                              {price.toLocaleString("vi-VN")}₫+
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
                        <SelectTrigger className="rounded-lg bg-accent border-border text-foreground">
                          <SelectValue placeholder="Tối đa">
                            {formatPriceValue(filters.priceRange[1], false)}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="any">
                            Không giới hạn tối đa
                          </SelectItem>
                          {[
                            10000000, 20000000, 30000000, 50000000, 100000000,
                            150000000,
                          ].map((price) => (
                            <SelectItem key={price} value={price.toString()}>
                              {price.toLocaleString("vi-VN")}₫
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  {/* Beds and Baths */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <Bed className="w-4 h-4 text-primary" />
                        <span>Phòng ngủ</span>
                      </div>
                      <Select
                        value={filters.beds}
                        onValueChange={(value) =>
                          handleFilterChange("beds", value, null)
                        }
                      >
                        <SelectTrigger className="rounded-lg bg-accent border-border text-foreground">
                          <SelectValue placeholder="Bất kỳ" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="any">
                            Bất kỳ số phòng ngủ nào
                          </SelectItem>
                          <SelectItem value="1">1+ phòng ngủ</SelectItem>
                          <SelectItem value="2">2+ phòng ngủ</SelectItem>
                          <SelectItem value="3">3+ phòng ngủ</SelectItem>
                          <SelectItem value="4">4+ phòng ngủ</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <Bath className="w-4 h-4 text-primary" />
                        <span>Phòng tắm</span>
                      </div>
                      <Select
                        value={filters.baths}
                        onValueChange={(value) =>
                          handleFilterChange("baths", value, null)
                        }
                      >
                        <SelectTrigger className="rounded-lg bg-accent border-border text-foreground">
                          <SelectValue placeholder="Bất kỳ" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="any">
                            Bất kỳ số phòng tắm nào
                          </SelectItem>
                          <SelectItem value="1">1+ phòng tắm</SelectItem>
                          <SelectItem value="2">2+ phòng tắm</SelectItem>
                          <SelectItem value="3">3+ phòng tắm</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  {/* Property Type */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <Home className="w-4 h-4 text-primary" />
                      <span>Loại bất động sản</span>
                    </div>
                    <Select
                      value={filters.propertyType || "any"}
                      onValueChange={(value) =>
                        handleFilterChange("propertyType", value, null)
                      }
                    >
                      <SelectTrigger className="rounded-lg bg-accent border-border text-foreground">
                        <SelectValue placeholder="Bất kỳ loại nào" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="any">Bất kỳ loại nào</SelectItem>
                        {Object.entries(PropertyTypeIcons).map(
                          ([type, Icon]) => (
                            <SelectItem key={type} value={type}>
                              <div className="flex items-center">
                                <Icon className="w-4 h-4 mr-2 text-primary" />
                                <span>
                                  {type === "APARTMENT" && "Căn hộ"}
                                  {type === "HOUSE" && "Nhà"}
                                  {type === "CONDO" && "Chung cư"}
                                  {type === "TOWNHOUSE" && "Nhà phố"}
                                  {type === "STUDIO" && "Căn hộ Studio"}
                                  {type === "ROOM" && "Phòng"}
                                </span>
                              </div>
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    className="w-full"
                    variant={"default"}
                    onClick={handleClearFilters}
                  >
                    Xóa bộ lọc
                  </Button>
                </CardContent>
              </Card>
            </CollapsibleContent>
          </Collapsible>
        </div>
        {/* Desktop Layout */}
        <div className="items-center justify-between hidden w-full gap-6 lg:flex">
          {/* Left Side - Filters */}
          <div className="flex items-center justify-start flex-1 gap-4">
            {/* Search Location */}
            <div className="relative min-w-[280px]">
              <MapPin className="absolute w-4 h-4 transform -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm địa điểm..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10 pr-12 h-11 rounded-xl border-border bg-accent text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/50"
              />
              <Button
                onClick={handleLocationSearch}
                size="sm"
                className="absolute p-0 transform -translate-y-1/2 rounded-lg right-1 top-1/2 h-9 w-9 bg-primary hover:bg-primary-500 text-primary-foreground"
              >
                <Search className="w-4 h-4" />
              </Button>
            </div>
            {/* Price Range */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <DollarSign className="w-4 h-4 text-primary" />
                <span className="hidden font-medium xl:inline text-foreground">
                  Giá:
                </span>
              </div>
              <div className="flex gap-1">
                <Select
                  value={filters.priceRange[0]?.toString() || "any"}
                  onValueChange={(value) =>
                    handleFilterChange("priceRange", value, true)
                  }
                >
                  <SelectTrigger className="h-10 rounded-lg w-28 border-border bg-accent text-foreground">
                    <SelectValue>
                      {formatPriceValue(filters.priceRange[0], true)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="any">
                      Không giới hạn tối thiểu
                    </SelectItem>
                    {[
                      5000000, 10000000, 15000000, 20000000, 30000000, 50000000,
                      100000000,
                    ].map((price) => (
                      <SelectItem key={price} value={price.toString()}>
                        {price.toLocaleString("vi-VN")}₫+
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
                  <SelectTrigger className="h-10 rounded-lg w-28 border-border bg-accent text-foreground">
                    <SelectValue>
                      {formatPriceValue(filters.priceRange[1], false)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="any">Không giới hạn tối đa</SelectItem>
                    {[
                      10000000, 20000000, 30000000, 50000000, 100000000,
                      150000000,
                    ].map((price) => (
                      <SelectItem key={price} value={price.toString()}>
                        {price.toLocaleString("vi-VN")}₫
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
                  <SelectTrigger className="h-10 rounded-lg w-28 border-border bg-accent text-foreground">
                    <SelectValue placeholder="Phòng ngủ" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="any">Bất kỳ phòng ngủ nào</SelectItem>
                    <SelectItem value="1">1+ phòng ngủ</SelectItem>
                    <SelectItem value="2">2+ phòng ngủ</SelectItem>
                    <SelectItem value="3">3+ phòng ngủ</SelectItem>
                    <SelectItem value="4">4+ phòng ngủ</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={filters.baths}
                  onValueChange={(value) =>
                    handleFilterChange("baths", value, null)
                  }
                >
                  <SelectTrigger className="h-10 rounded-lg w-28 border-border bg-accent text-foreground">
                    <SelectValue placeholder="Phòng tắm" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="any">Bất kỳ phòng tắm nào</SelectItem>
                    <SelectItem value="1">1+ phòng tắm</SelectItem>
                    <SelectItem value="2">2+ phòng tắm</SelectItem>
                    <SelectItem value="3">3+ phòng tắm</SelectItem>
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
              <SelectTrigger className="h-10 rounded-lg w-36 border-border bg-accent text-foreground">
                <SelectValue placeholder="Loại nhà" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="any">Bất kỳ loại nào</SelectItem>
                {Object.entries(PropertyTypeIcons).map(([type, Icon]) => (
                  <SelectItem key={type} value={type}>
                    <div className="flex items-center">
                      <Icon className="w-4 h-4 mr-2 text-primary" />
                      <span>
                        {type === "APARTMENT" && "Căn hộ"}
                        {type === "HOUSE" && "Nhà"}
                        {type === "CONDO" && "Chung cư"}
                        {type === "TOWNHOUSE" && "Nhà phố"}
                        {type === "STUDIO" && "Căn hộ Studio"}
                        {type === "ROOM" && "Phòng"}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant={"outline"}
              onClick={handleClearFilters}
              className=""
            >
              Xóa bộ lọc
            </Button>
          </div>
          {/* Right Side - View Mode */}
          <div className="flex items-center gap-4">
            <div className="flex overflow-hidden border border-border rounded-xl bg-accent">
              <Button
                variant="ghost"
                className={cn(
                  "px-4 py-2 rounded-none hover:bg-primary/10",
                  viewMode === "list"
                    ? "bg-primary text-primary-foreground hover:bg-primary-500"
                    : "text-muted-foreground"
                )}
                onClick={() => dispatch(setViewMode("list"))}
              >
                <List className="w-4 h-4 mr-2" />
              </Button>
              <Button
                variant="ghost"
                className={cn(
                  "px-4 py-2 rounded-none hover:bg-primary/10",
                  viewMode === "grid"
                    ? "bg-primary text-primary-foreground hover:bg-primary-500"
                    : "text-muted-foreground"
                )}
                onClick={() => dispatch(setViewMode("grid"))}
              >
                <Grid className="w-4 h-4 mr-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiltersBar;
