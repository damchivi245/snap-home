"use client";

import SettingsForm from "@/components/SettingsForm";
import {
  useGetAuthUserQuery,
  useUpdateTenantSettingsMutation,
} from "@/state/api";
import React from "react";

const TenantSettingsPageView = () => {
  const { data: authUser, isLoading } = useGetAuthUserQuery();
  const [updateTenant] = useUpdateTenantSettingsMutation();

  if (isLoading) {
    return <>Loading...</>;
  }
  const initialData = {
    name: authUser?.userInfo.name || "Unknown",
    email: authUser?.userInfo.email || "Unknown",
    phoneNumber: authUser?.userInfo.phoneNumber,
  };

  const handleSubmit = async (data: typeof initialData) => {
    await updateTenant({
      cognitoId: authUser?.cognitoInfo.userId,
      ...data,
    });
  };
  return (
    <>
      <SettingsForm
        userType="tenant"
        onSubmit={handleSubmit}
        initialData={initialData}
      />
    </>
  );
};

export default TenantSettingsPageView;
