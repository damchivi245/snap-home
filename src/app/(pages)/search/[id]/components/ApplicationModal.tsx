"use client";

import { CustomFormField } from "@/components/FormField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { type ApplicationFormData, applicationSchema } from "@/lib/schemas";
import { useCreateApplicationMutation, useGetAuthUserQuery } from "@/state/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyId: number;
}

const ApplicationModal = ({
  isOpen,
  onClose,
  propertyId,
}: ApplicationModalProps) => {
  const [createApplication] = useCreateApplicationMutation();
  const { data: authUser } = useGetAuthUserQuery();

  const form = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      name: authUser?.userInfo.name || "",
      email: authUser?.userInfo.email || "",
      phoneNumber: authUser?.userInfo.phoneNumber || "",
      message: "",
    },
  });

  const onSubmit = async (data: ApplicationFormData) => {
    if (!authUser || authUser.userRole !== "tenant") {
      throw new Error("Authentication");
    }

    try {
      await createApplication({
        ...data,
        applicationDate: new Date().toISOString(),
        status: "Pending",
        propertyId: propertyId,
        tenantCognitoId: authUser.cognitoInfo.userId,
      }).unwrap();

      form.reset();
      onClose();
    } catch (error) {
      console.error("Gửi đơn ứng tuyển thất bại", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-6 border shadow-lg bg-card border-border rounded-xl">
        <DialogHeader className="mb-4 text-center">
          <DialogTitle className="text-2xl font-bold text-foreground">
            Đơn thuê căn hộ
          </DialogTitle>
          <DialogDescription>Vui lòng nhập đầy đủ thông tin</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <CustomFormField
              name="name"
              label="Tên"
              type="text"
              placeholder="Nhập họ và tên đầy đủ của bạn"
            />
            <CustomFormField
              name="email"
              label="Email"
              type="email"
              placeholder="Nhập địa chỉ email của bạn"
            />
            <CustomFormField
              name="phoneNumber"
              label="Số điện thoại"
              type="text"
              placeholder="Nhập số điện thoại của bạn"
            />
            <CustomFormField
              name="message"
              label="Tin nhắn (Tùy chọn)"
              type="textarea"
              placeholder="Nhập bất kỳ thông tin bổ sung nào"
            />
            <Button
              type="submit"
              className="w-full py-3 text-lg font-semibold transition-all duration-200 shadow-md bg-primary hover:bg-primary-500 text-primary-foreground rounded-xl hover:shadow-lg"
            >
              Gửi đơn thuê nhà
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default ApplicationModal;
