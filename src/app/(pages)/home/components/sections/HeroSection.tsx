"use client";

import Image from "next/image";
import type React from "react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { setFilters } from "@/state";
import { useRouter } from "next/navigation";
import { Search, MapPin } from "lucide-react";

const HeroSection = () => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleLocationSearch = async () => {
    try {
      const trimmedQuery = searchQuery.trim().normalize("NFC");
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          trimmedQuery
        )}.json?language=vi&fuzzyMatch=true&country=VN&access_token=${
          process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
        }`
      );
      const data = await response.json();
      if (data.features && data.features.length > 0) {
        const bestMatch =
          data.features.find(
            (f: { place_type: string[]; place_name: string }) =>
              f.place_type.includes("place") &&
              f.place_name.toLowerCase().includes("vietnam")
          ) || data.features[0];
        const [lng, lat] = bestMatch.center;
        dispatch(
          setFilters({
            location: trimmedQuery,
            coordinates: [lng, lat],
          })
        );
        const params = new URLSearchParams({
          location: trimmedQuery,
          lat: lat.toString(),
          lng: lng.toString(),
        });
        router.push(`/search?${params.toString()}`);
      }
    } catch (error) {
      console.error("error search location:", error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLocationSearch();
    }
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <Image
        src={"/images/landing-splash.jpg"}
        alt="Tìm kiếm nhà ở"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />

      {/* Content Container */}
      <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-3 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <span>Tìm kiếm căn hộ cao cấp hàng đầu Việt Nam</span>
          </div>

          {/* Main Heading */}
          <h1 className="mb-3 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
            Bắt đầu hành trình tìm kiếm
            <span className="block text-transparent bg-gradient-to-r from-primary-300 to-primary bg-clip-text">
              ngôi nhà hoàn hảo
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mb-6 text-lg sm:text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Khám phá hàng nghìn căn hộ cho thuê được tuyển chọn kỹ lưỡng, phù
            hợp với phong cách sống và nhu cầu của bạn
          </p>

          {/* Search Section */}
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 p-2 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl">
              <div className="relative flex-1">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tìm theo thành phố, quận huyện hoặc địa chỉ..."
                  className="pl-12 pr-4 py-4 text-lg border-none bg-transparent focus:ring-0 focus:outline-none placeholder:text-gray-500"
                />
              </div>
              <Button
                onClick={handleLocationSearch}
                size="lg"
                className="px-8 py-4 text-lg font-semibold bg-primary hover:to-primary-500 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Search className="w-5 h-5 mr-2" />
                Tìm kiếm
              </Button>
            </div>

            {/* Popular Searches */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-300 mb-3">Tìm kiếm phổ biến:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Hà Nội",
                  "Hồ Chí Minh",
                  "Đà Nẵng",
                  "Hải Phòng",
                  "Cần Thơ",
                ].map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setSearchQuery(city);
                      dispatch(setFilters({ location: city }));
                    }}
                    className="px-4 py-2 text-sm text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-200 hover:scale-105"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-4 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-xl sm:text-4xl font-bold text-white mb-2">
                10,000+
              </div>
              <div className="text-gray-300 text-sm md:text-base">Căn hộ</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-4xl font-bold text-white mb-2">
                50+
              </div>
              <div className="text-gray-300 text-sm md:text-base">
                Thành phố
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-4xl font-bold text-white mb-2">
                99%
              </div>
              <div className="text-gray-300 text-sm md:text-base">
                Khách hàng hài lòng
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
