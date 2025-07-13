import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,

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

const DiscoverSection = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      variants={containerVariants}
      className="py-12 mb-16 bg-background"
    >
      <div className="max-w-6xl px-6 mx-auto xl:max-w-7xl sm:px-8 lg:px-12 xl:px-16">
        <motion.div variants={itemVariants} className="my-12 text-center ">
          <h2 className="text-3xl font-semibold leading-tight text-foreground">
            Discover
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Find Your Dream Rental Property Today!
          </p>
          <p className="max-w-3xl mx-auto mt-2 text-gray-500">
            Searching for your dream rental property has ever been easier. With
            our user-friendly search feature, you can quickly find the perfect
            home that meets all your needs. Start your search today and discover
            your dream rental property!
          </p>
        </motion.div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12 xl:gap-16">
          {[
            {
              imageSrc: "/images/landing-icon-wand.png",
              title: "Search for Properties",
              description:
                "Browse through our extensive collection of rental properties in your desired location.",
            },
            {
              imageSrc: "/images/landing-icon-calendar.png",
              title: "Book your Rental",
              description:
                "Once you found the perfect rental property, easily book it online with just a few click.",
            },
            {
              imageSrc: "/images/landing-icon-heart.png",
              title: "Enjoy your New Home",
              description:
                "Move into your new rental property and start enjoy your new home.",
            },
          ].map((card, index) => (
            <motion.div key={index} variants={itemVariants} className="">
              <DiscoverCard {...card} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const DiscoverCard = ({
  imageSrc,
  title,
  description,
}: {
  imageSrc: string;
  title: string;
  description: string;
}) => {
  return (
    <div className="px-4 py-12 rounded-lg shadow-lg md:h-72 bg-background ">
      <div className="bg-primary-500 p-[0.6rem] rounded-full mb-4 size-10 mx-auto">
        <Image
          src={imageSrc}
          width={30}
          height={30}
          className="size-full"
          alt={title}
        />
      </div>
      <h3 className="mt-4 text-xl font-medium text-center text-muted-foreground">
        {title}
      </h3>
      <p className="mt-2 text-base text-center text-muted-foreground">
        {description}
      </p>
    </div>
  );
};

export default DiscoverSection;
