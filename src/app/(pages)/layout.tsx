import Navbar from "@/components/Navbar";
import React, { ReactNode } from "react";
import FooterSection from "./home/components/sections/FooterSection";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className={`size-full flex flex-col pt-[55px]`}>{children}</main>
      <FooterSection />
    </div>
  );
};

export default Layout;
