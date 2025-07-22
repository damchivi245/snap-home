"use client";

import React, { ReactNode, useEffect, useState } from "react";
import AppSidebar from "../AppSidebar";
import Navbar from "../Navbar";
import { NAVBAR_HEIGHT } from "@/lib/constants";
import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";
import { SidebarProvider } from "../ui/sidebar";
import Loading from "../Loading";

const DashboardLayoutWrapper = ({ children }: { children: ReactNode }) => {
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (authUser) {
      const userRole = authUser.userRole.toLowerCase();

      const isCorrectPath =
        (userRole === "manager" && pathname.startsWith("/managers")) ||
        (userRole === "tenant" && pathname.startsWith("/tenants"));

      if (!isCorrectPath) {
        router.push(
          userRole === "manager"
            ? "/managers/properties"
            : "/tenants/favorites",
          { scroll: false }
        );
      } else {
        setIsLoading(false);
      }
    }
  }, [authUser, pathname, router]);

  if (isLoading || authLoading)
    return (
      <>
        <Loading />
      </>
    );
  if (!authUser?.userRole) return null;

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full bg-background">
        <Navbar />
        <div style={{ marginTop: `${NAVBAR_HEIGHT}px` }}>
          <main className="flex ">
            <AppSidebar userType={authUser?.userRole} />
            <div className="flex-grow transition-all duration-500">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayoutWrapper;
