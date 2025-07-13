"use client";
import StoreProvider from "@/state/redux";
import React, { ReactNode } from "react";

const providers = ({ children }: { children: ReactNode }) => {
  return <StoreProvider>{children}</StoreProvider>;
};

export default providers;
