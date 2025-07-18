"use client";

import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";
import React, { ReactNode, useEffect } from "react";
import Navbar from "../Navbar";
import FooterSection from "@/app/(pages)/home/components/sections/FooterSection";

const HomeLayoutWrapper = ({ children }: { children: ReactNode }) => {
  const { data: authUser } = useGetAuthUserQuery();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const userRole = authUser?.userRole.toLowerCase();

    // Nếu manager vào sai path → chuyển hướng về managers/properties
    const isIncorrectManagerPath =
      userRole === "manager" &&
      (pathname.startsWith("/search") || pathname === "/");

    if (isIncorrectManagerPath) {
      router.push("/managers/properties", { scroll: false });
    }
  }, [authUser, pathname, router]);

  return (
    <div className="flex flex-col items-center w-full">
      <Navbar />
      <main className="size-full flex flex-col pt-[55px]">{children}</main>
      <FooterSection />
    </div>
  );
};

export default HomeLayoutWrapper;
