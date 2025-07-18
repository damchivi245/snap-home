"use client";

import React, { ReactNode } from "react";

const AuthLayoutWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative">
      <main className="size-full ">{children}</main>
    </div>
  );
};

export default AuthLayoutWrapper;
