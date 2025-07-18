"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { type SettingsFormData, settingsSchema } from "@/lib/schemas";
import { CustomFormField } from "./FormField";

interface SettingsFormProps {
  initialData: SettingsFormData;
  onSubmit: (data: SettingsFormData) => Promise<void>;
  userType: "manager" | "tenant";
}

const SettingsForm = ({
  initialData,
  onSubmit,
  userType,
}: SettingsFormProps) => {
  const [editMode, setIsEditMode] = useState(false);
  const form = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: initialData,
  });

  const toggleEditMode = () => {
    setIsEditMode(!editMode);
    if (editMode) {
      form.reset(initialData); // Reset form to initial data when canceling edit
    }
  };

  const handleSubmit = async (data: SettingsFormData) => {
    await onSubmit(data);
    setIsEditMode(false);
  };

  const userTypeLabel = userType === "manager" ? "Quản lý" : "Khách thuê";

  return (
    <div className="p-8 bg-background min-h-[calc(100vh-64px)]">
      {" "}
      {/* Adjusted padding and added min-height */}
      <div className="mb-6">
        {" "}
        {/* Increased margin-bottom */}
        <h1 className="text-3xl font-bold text-foreground">
          {" "}
          {/* Larger, bolder title */}
          {`Cài đặt tài khoản ${userTypeLabel}`}
        </h1>
        <p className="text-base text-muted-foreground mt-2">
          {" "}
          {/* Adjusted text size and color */}
          Quản lý tùy chọn tài khoản và thông tin cá nhân của bạn.
        </p>
      </div>
      <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
        {" "}
        {/* Enhanced card styling */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <CustomFormField name="name" label="Tên" disabled={!editMode} />

            <CustomFormField name="email" label="Email" disabled={!editMode} />
            <CustomFormField
              name="phoneNumber"
              label="Phone Number"
              disabled={!editMode}
            />
            <div className="pt-6 flex justify-end gap-4">
              {" "}
              {/* Aligned buttons to the right, added gap */}
              <Button
                type="button"
                variant="outline"
                onClick={toggleEditMode}
                className="border-border text-foreground hover:bg-accent hover:text-foreground bg-transparent"
              >
                {editMode ? "Hủy" : "Chỉnh sửa"}
              </Button>
              {editMode && (
                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary-500 text-primary-foreground"
                >
                  Lưu thay đổi
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default SettingsForm;
