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
      form.reset(initialData);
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
      <div className="mb-6">
        {" "}
        <h1 className="text-3xl font-bold text-foreground">
          {" "}
          {`Cài đặt tài khoản ${userTypeLabel}`}
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          {" "}
          Quản lý tùy chọn tài khoản và thông tin cá nhân của bạn.
        </p>
      </div>
      <div className="p-8 border shadow-lg bg-card border-border rounded-xl">
        {" "}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <CustomFormField name="name" label="Tên" disabled={!editMode} />

            <CustomFormField name="email" label="Email" disabled={!editMode} />
            <CustomFormField
              name="phoneNumber"
              label="Số điện thoại"
              disabled={!editMode}
            />
            <div className="flex justify-end gap-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={toggleEditMode}
                className="bg-transparent border-border text-foreground hover:bg-accent hover:text-foreground"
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
