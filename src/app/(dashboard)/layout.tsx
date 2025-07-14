import DashboardLayoutWrapper from "@/components/layouts/DashboardLayoutWrapper";

import React, { ReactNode } from "react";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return <DashboardLayoutWrapper> {children}</DashboardLayoutWrapper>;
};

export default DashboardLayout;
