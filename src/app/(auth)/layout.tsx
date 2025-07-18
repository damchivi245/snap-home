import AuthLayoutWrapper from "@/components/layouts/AuthLayoutWrapper";

import React, { ReactNode } from "react";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return <AuthLayoutWrapper> {children}</AuthLayoutWrapper>;
};

export default DashboardLayout;
