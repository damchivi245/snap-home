import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 20 },
};

const FeaturesSection = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="px-6 py-24 sm-px-8 lg:px-12 xl:px-16 bg-background"
    >
      <div className="max-w-4xl mx-auto xl:max-w-6xl">
        <motion.h2
          variants={itemVariants}
          className="w-full mx-auto mb-12 text-3xl font-bold text-center sm:w-2/3"
        >
          Quickly find the home you want using our effective search filter!
        </motion.h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12 xl:gap-16">
          {[0, 1, 2].map((index) => (
            <motion.div key={index} variants={itemVariants} className="">
              <FeaturesCard
                imageSrc={`/images/landing-search${3 - index}.png`}
                title={
                  [
                    "Trustworthy and Verified Listings",
                    "Browse Rental Listings With Ease",
                    "Simplify Your Rental Search With Advanced",
                  ][index]
                }
                description={
                  [
                    "Discover the best rental options with user reviews and ratings.",
                    "Get access to user reviews and ratings for a better understanding of rental options.",
                    "Find trustworthy and verified rental listings to ensure a hassle-free experience.",
                  ][index]
                }
                linkHref={["/explore", "/search", "/discover"][index]}
                linkText={["Explore", "Search", "Discover"][index]}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const FeaturesCard = ({
  imageSrc,
  title,
  description,
  linkText,
  linkHref,
}: {
  imageSrc: string;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
}) => {
  return (
    <div className="text-center ">
      <div className="flex items-center justify-center h-48 p-4 mb-4 rounded-lg">
        <Image
          src={imageSrc}
          width={400}
          height={400}
          className="object-contain size-full"
          alt={title}
        />
      </div>
      <h3 className="mb-2 text-xl font-semibold ">{title}</h3>
      <p className="mb-4">{description}</p>
      <Link
        href={linkHref}
        className="inline-block px-4 py-2 border rounded border-muted-foreground hover:bg-gray-100"
        scroll={false}
      >
        {linkText}
      </Link>
    </div>
  );
};

export default FeaturesSection;
