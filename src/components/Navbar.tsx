import { NAVBAR_HEIGHT } from "@/lib/constants";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div
      className={`fixed top-0 left-0 z-50 w-full shadow-xl h-[${NAVBAR_HEIGHT}px]`}
    >
      <div className="flex items-center justify-center w-full px-3 py-8 bg-primary text-muted">
        <div className="flex items-center gap-4 md:gap-6">
          <Link
            href={"/"}
            className="cursor-pointer hover:text-primary-300"
          ></Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
