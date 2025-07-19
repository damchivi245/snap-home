"use client";

import Header from "@/components/Header";
import { Form } from "@/components/ui/form";
import { type PropertyFormData, propertySchema } from "@/lib/schemas";
import { useCreatePropertyMutation, useGetAuthUserQuery } from "@/state/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Resolver } from "react-hook-form";
import { Button } from "@/components/ui/button";
import imageCompression from "browser-image-compression";
import { Separator } from "@/components/ui/separator";
import { CustomFormField } from "@/components/FormField";
import { AmenityEnum, HighlightEnum, PropertyTypeEnum } from "@/lib/constants";
const AddNewPropertyPageView = () => {
  const [createProperty] = useCreatePropertyMutation();
  const { data: authUser } = useGetAuthUserQuery();

  const form = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema) as Resolver<PropertyFormData>,
    defaultValues: {
      name: "",
      description: "",
      pricePerMonth: 1000,
      securityDeposit: 500,
      applicationFee: 100,
      isPetsAllowed: true,
      isParkingIncluded: true,
      photoUrls: [],
      amenities: [],
      highlights: [],
      beds: 1,
      baths: 1,
      squareFeet: 1000,
      address: "",
      city: "",
      state: "",
      country: "",
      postalCode: "",
    },
  });

  const onSubmit = async (data: PropertyFormData) => {
    if (!authUser?.cognitoInfo?.userId) {
      throw new Error("No manager ID found");
    }

    const formData = new FormData();
    for (const [key, value] of Object.entries(data)) {
      if (key === "photoUrls") {
        const files = value as File[];
        for (const file of files) {
          try {
            const compressedFile = await imageCompression(file, {
              maxSizeMB: 1,
              maxWidthOrHeight: 1200,
              useWebWorker: true,
            });
            formData.append("photos", compressedFile, compressedFile.name);
          } catch (error) {
            console.error("Lỗi nén ảnh:", error);
          }
        }
      } else if (Array.isArray(value)) {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    }
    formData.append("managerCognitoId", authUser.cognitoInfo.userId);

    try {
      await createProperty(formData).unwrap();
      form.reset();
    } catch (error) {
      console.error("Thêm bất động sản thất bại", error);
    }
  };

  return (
    <div className="dashboard-container">
      <Header
        title="Thêm bất động sản mới"
        subtitle="Tạo một danh sách bất động sản mới với thông tin chi tiết"
      />
      <div className="p-6 border shadow-lg bg-card border-border rounded-xl">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="p-4 space-y-8"
          >
            {/* Basic Information */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">
                Thông tin cơ bản
              </h2>
              <div className="space-y-4">
                <CustomFormField name="name" label="Tên bất động sản" />
                <CustomFormField
                  name="description"
                  label="Mô tả"
                  type="textarea"
                />
                <CustomFormField
                  name="propertyType"
                  label="Loại bất động sản"
                  type="select"
                  options={Object.keys(PropertyTypeEnum).map((type) => ({
                    value: type,
                    label: type
                      .replace(/_/g, " ")
                      .toLowerCase()
                      .replace(/\b\w/g, (char) => char.toUpperCase()),
                  }))}
                />
              </div>
            </div>

            <Separator className="bg-border" />

            {/* Fees */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Phí</h2>
              <div className="space-y-4">
                <CustomFormField
                  name="pricePerMonth"
                  label="Giá thuê mỗi tháng (₫)"
                  type="number"
                />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <CustomFormField
                    name="securityDeposit"
                    label="Tiền đặt cọc (₫)"
                    type="number"
                  />
                  <CustomFormField
                    name="applicationFee"
                    label="Phí đăng ký (₫)"
                    type="number"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-border" />

            {/* Property Details */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">
                Chi tiết bất động sản
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <CustomFormField
                  name="beds"
                  label="Số phòng ngủ"
                  type="number"
                />
                <CustomFormField
                  name="baths"
                  label="Số phòng tắm"
                  type="number"
                />
                <CustomFormField
                  name="squareFeet"
                  label="Diện tích (m²)"
                  type="number"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-2">
                <CustomFormField
                  name="isPetsAllowed"
                  label="Cho phép thú cưng"
                  type="switch"
                />
                <CustomFormField
                  name="isParkingIncluded"
                  label="Bao gồm chỗ đậu xe"
                  type="switch"
                />
              </div>
            </div>

            <Separator className="bg-border" />

            {/* Amenities and Highlights */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">
                Tiện ích và Điểm nổi bật
              </h2>
              <div className="space-y-4">
                <CustomFormField
                  name="amenities"
                  label="Tiện ích"
                  type="multi-select"
                  options={Object.keys(AmenityEnum).map((amenity) => ({
                    value: amenity,
                    label: amenity
                      .replace(/_/g, " ")
                      .toLowerCase()
                      .replace(/\b\w/g, (char) => char.toUpperCase()),
                  }))}
                />
                <CustomFormField
                  name="highlights"
                  label="Điểm nổi bật"
                  type="multi-select"
                  options={Object.keys(HighlightEnum).map((highlight) => ({
                    value: highlight,
                    label: highlight
                      .replace(/_/g, " ")
                      .toLowerCase()
                      .replace(/\b\w/g, (char) => char.toUpperCase()),
                  }))}
                />
              </div>
            </div>

            <Separator className="bg-border" />

            {/* Photos */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">
                Ảnh bất động sản
              </h2>
              <CustomFormField
                name="photoUrls"
                label="Tải ảnh lên"
                type="file"
                accept="image/*"
              />
            </div>

            <Separator className="bg-border" />

            {/* Location Information */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">
                Thông tin vị trí
              </h2>
              <div className="space-y-4">
                <CustomFormField name="address" label="Địa chỉ" />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <CustomFormField name="city" label="Thành phố" />
                  <CustomFormField name="state" label="Tỉnh/Thành phố" />
                  <CustomFormField name="postalCode" label="Mã bưu chính" />
                </div>
                <CustomFormField name="country" label="Quốc gia" />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full mt-8 bg-primary hover:bg-primary-500 text-primary-foreground"
            >
              Tạo bất động sản
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default AddNewPropertyPageView;
