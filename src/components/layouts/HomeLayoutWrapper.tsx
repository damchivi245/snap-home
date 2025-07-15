"use client";

import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";
import React, { ReactNode, useEffect, useState } from "react";
import Navbar from "../Navbar";
import FooterSection from "@/app/(pages)/home/components/sections/FooterSection";

const HomeLayoutWrapper = ({ children }: { children: ReactNode }) => {
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;

    // ❌ Không có authUser → chuyển hướng về đăng nhập
    if (!authUser) {
      router.push("/signin");
      return;
    }

    const userRole = authUser.userRole.toLowerCase();

    // ❌ Nếu manager vào sai path → chuyển hướng về managers/properties
    const isIncorrectManagerPath =
      userRole === "manager" &&
      (pathname.startsWith("/search") || pathname === "/");

    if (isIncorrectManagerPath) {
      router.push("/managers/properties", { scroll: false });
    } else {
      setIsLoading(false);
    }
  }, [authUser, authLoading, pathname, router]);

  if (isLoading || authLoading) return <>Loading...</>;

  return (
    <div className="flex flex-col items-center w-full">
      <Navbar />
      <main className="size-full flex flex-col pt-[55px]">{children}</main>
      <FooterSection />
    </div>
  );
};

export default HomeLayoutWrapper;
