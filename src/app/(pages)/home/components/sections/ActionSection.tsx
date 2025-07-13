import Image from "next/image";
import React from "react";

import { motion } from "framer-motion";
import Link from "next/link";

const ActionSection = () => {
  return (
    <div className="relative py-24">
      <Image
        src={"/images/landing-call-to-action.jpg"}
        alt="Rental Search Section Background"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/60"></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-4xl px-6 py-12 mx-auto xl:max-w-6xl sm:px-8 lg:px-12 xl:px-16"
      >
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="mb-6 md:mb-0 md:mr-10">
            <h2 className="text-2xl font-bold text-white">
              Find Your Dream Rental
            </h2>
          </div>
          <div className="">
            <p className="mb-3 text-white">
              Discover a wide range of rental property in your desrired
              location.
            </p>
            <div className="flex justify-center gap-4 md:justify-start">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-block px-6 py-3 font-semibold bg-white rounded-lg text-primary-500 hover:bg-primary-300 hover:text-white"
              >
                Search
              </button>
              <Link
                href={"/sign-up"}
                className="inline-block px-6 py-3 font-semibold text-white rounded-lg bg-primary hover:bg-primary-500"
                scroll={false}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ActionSection;
