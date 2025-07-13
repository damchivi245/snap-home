import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
const HeroSection = () => {
  return (
    <div className="relative h-screen">
      <Image
        src={"/images/landing-splash.jpg"}
        alt="Hero"
        fill
        className="object-cover object-center"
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
                // value={}
                onChange={() => {}}
                placeholder="Search by city, neighborhood or address"
                className="w-full h-12 max-w-lg bg-white border-none rounded-none rounded-l-xl"
              />
              <Button className="h-12 border-none rounded-none rounded-r-xl">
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
