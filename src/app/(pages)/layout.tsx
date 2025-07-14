import React, { ReactNode } from "react";
import HomeLayoutWrapper from "@/components/layouts/HomeLayoutWrapper";

const Layout = ({ children }: { children: ReactNode }) => {
  return <HomeLayoutWrapper>{children}</HomeLayoutWrapper>;
};

export default Layout;
