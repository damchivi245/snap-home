"use client";

import {
  useGetAuthUserQuery,
  useUpdateManagerSettingsMutation,
} from "@/state/api";
import Loading from "@/components/Loading";
import { AlertCircle } from "lucide-react";
import SettingsForm from "@/components/SettingsForm";

const ManagerSettingsPageView = () => {
  const { data: authUser, isLoading, isError } = useGetAuthUserQuery();
  const [updateManager] = useUpdateManagerSettingsMutation();

  if (isLoading) {
    return <Loading />;
  }

  if (isError || !authUser) {
    return (
      <div className="dashboard-container">
        <div className="flex flex-col items-center justify-center py-12 border shadow-md bg-card border-border rounded-xl">
          <AlertCircle className="w-12 h-12 mb-4 text-destructive" />
          <h3 className="mb-2 text-lg font-semibold text-foreground">
            Lỗi khi tải cài đặt
          </h3>
          <p className="text-center text-muted-foreground">
            Không thể tải thông tin cài đặt của quản lý. Vui lòng thử lại sau.
          </p>
        </div>
      </div>
    );
  }

  const initialData = {
    name: authUser?.userInfo?.name || "Không xác định",
    email: authUser?.userInfo?.email || "Không xác định",
    phoneNumber: authUser?.userInfo?.phoneNumber || "",
  };

  const handleSubmit = async (data: typeof initialData) => {
    await updateManager({
      cognitoId: authUser?.cognitoInfo?.userId,
      ...data,
    });
  };

  return (
    <SettingsForm
      userType="manager"
      onSubmit={handleSubmit}
      initialData={initialData}
    />
  );
};

export default ManagerSettingsPageView;
