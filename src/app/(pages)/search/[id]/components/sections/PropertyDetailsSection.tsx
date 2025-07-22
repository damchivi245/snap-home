"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AmenityIcons, HighlightIcons } from "@/lib/constants"; // Import from new constants file
import { HelpCircle, Car, PawPrint } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { formatEnumString } from "@/lib/utils";
import Loading from "@/components/Loading";

const PropertyDetailsSection = ({
  property,
  isLoading,
  isError,
}: PropertySectionProps) => {
  if (isLoading)
    return (
      <div>
        <Loading />
      </div>
    );
  if (isError || !property) {
    return (
      <div className="text-center py-8 text-destructive">
        Không tìm thấy bất động sản hoặc có lỗi xảy ra.
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl shadow-md p-6">
      {/* Amenities */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-foreground mb-4">
          Bao gồm các tiện ích
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {property.amenities.map((amenity: AmenityEnum) => {
            const Icon = AmenityIcons[amenity] || HelpCircle;
            return (
              <div
                key={amenity}
                className="flex flex-col items-center justify-center p-4 bg-accent/30 rounded-lg border border-border text-center"
              >
                <Icon className="w-6 h-6 mb-2 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {formatEnumString(amenity)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <Separator className="my-6 bg-border" />

      {/* Highlights */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-foreground mb-4">Điểm nổi bật</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {property.highlights.map((highlight: HighlightEnum) => {
            const Icon = HighlightIcons[highlight] || HelpCircle;
            return (
              <div
                key={highlight}
                className="flex flex-col items-center justify-center p-4 bg-accent/30 rounded-lg border border-border text-center"
              >
                <Icon className="w-6 h-6 mb-2 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {formatEnumString(highlight)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <Separator className="my-6 bg-border" />

      {/* Tabs Section */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">
          Phí và Chính sách
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Các khoản phí dưới đây dựa trên dữ liệu do cộng đồng cung cấp và có
          thể không bao gồm các khoản phí và tiện ích bổ sung.
        </p>
        <Tabs defaultValue="required-fees" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-accent/50 border border-border rounded-lg p-1">
            <TabsTrigger
              value="required-fees"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm data-[state=active]:border-primary/20 text-muted-foreground hover:text-foreground transition-colors"
            >
              Phí bắt buộc
            </TabsTrigger>
            <TabsTrigger
              value="pets"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm data-[state=active]:border-primary/20 text-muted-foreground hover:text-foreground transition-colors"
            >
              Thú cưng
            </TabsTrigger>
            <TabsTrigger
              value="parking"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm data-[state=active]:border-primary/20 text-muted-foreground hover:text-foreground transition-colors"
            >
              Đậu xe
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="required-fees"
            className="mt-6 bg-accent/20 border border-border rounded-lg p-4"
          >
            <p className="font-semibold text-foreground mb-3">
              Phí chuyển vào một lần
            </p>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b border-border-foreground/20 last:border-b-0">
                <span className="text-muted-foreground">Phí đăng ký</span>
                <span className="font-medium text-foreground">
                  {property.applicationFee.toLocaleString("vi-VN")}₫
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-border-foreground/20 last:border-b-0">
                <span className="text-muted-foreground">Tiền đặt cọc</span>
                <span className="font-medium text-foreground">
                  {property.securityDeposit.toLocaleString("vi-VN")}₫
                </span>
              </div>
            </div>
          </TabsContent>
          <TabsContent
            value="pets"
            className="mt-6 bg-accent/20 border border-border rounded-lg p-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <PawPrint className="w-5 h-5 text-primary" />
              <p className="font-semibold text-foreground">
                Thú cưng{" "}
                {property.isPetsAllowed ? "được phép" : "không được phép"}
              </p>
            </div>
            {!property.isPetsAllowed && (
              <p className="text-sm text-muted-foreground">
                Vui lòng liên hệ quản lý để biết thêm chi tiết về chính sách thú
                cưng.
              </p>
            )}
          </TabsContent>
          <TabsContent
            value="parking"
            className="mt-6 bg-accent/20 border border-border rounded-lg p-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <Car className="w-5 h-5 text-primary" />
              <p className="font-semibold text-foreground">
                Chỗ đậu xe{" "}
                {property.isParkingIncluded ? "đã bao gồm" : "không bao gồm"}
              </p>
            </div>
            {!property.isParkingIncluded && (
              <p className="text-sm text-muted-foreground">
                Có thể có phí đậu xe riêng. Vui lòng liên hệ quản lý để biết
                thêm chi tiết.
              </p>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PropertyDetailsSection;
