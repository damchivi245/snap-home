"use client";

import SettingsForm from "@/components/SettingsForm";
import {
  useGetAuthUserQuery,
  useUpdateManagerSettingsMutation,
} from "@/state/api";
import React from "react";

const ManagerSettingsPageView = () => {
  const { data: authUser, isLoading } = useGetAuthUserQuery();
  console.log("authUser", authUser);
  const [updateManager] = useUpdateManagerSettingsMutation();

  if (isLoading) {
    return <>Loading...</>;
  }
  const initialData = {
    name: authUser?.userInfo.name || "Unknown",
    email: authUser?.userInfo.email || "Unknown",
    phoneNumber: authUser?.userInfo.phoneNumber,
  };

  const handleSubmit = async (data: typeof initialData) => {
    await updateManager({
      cognitoId: authUser?.cognitoInfo.userId,
      ...data,
    });
  };
  return (
    <>
      <SettingsForm
        userType="manager"
        onSubmit={handleSubmit}
        initialData={initialData}
      />
    </>
  );
};

export default ManagerSettingsPageView;
