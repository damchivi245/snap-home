import Image from "next/image";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { setFilters } from "@/state";
import { useRouter } from "next/navigation";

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
        )}.json?language=vi&fuzzyMatch=true&proximity=106.6,10.8&access_token=${
          process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
        }`
      );
      const data = await response.json();

      if (data.features && data.features.length > 0) {
        const bestMatch =
          data.features.find(
            (f: { place_type: string | string[]; place_name: string }) =>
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

  return (
    <div className="relative h-screen">
      <Image
        src={"/images/landing-splash.jpg"}
        alt="Hero"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-black/60 ">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute w-full text-center transform top-1/3"
        >
          <div className="max-w-4xl px-16 mx-auto sm-px-12">
            <h1 className="mb-4 text-5xl font-bold text-white">
              Start your journey finding the perfect place to call home
            </h1>
            <p className="mb-8 text-xl font-bold text-white">
              Explore our wide range of rental properites tailored to fit your
              lifestyle and needs!
            </p>
            <div className="flex justify-center">
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, neighborhood or address"
                className="w-full h-12 max-w-lg bg-white border-none rounded-none rounded-l-xl"
              />
              <Button
                onClick={handleLocationSearch}
                className="h-12 border-none rounded-none rounded-r-xl"
              >
                Search
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
