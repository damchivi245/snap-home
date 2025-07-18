"use client";

import Card from "@/components/Card";
import Header from "@/components/Header";
import Loading from "@/components/Loading";
import { useGetAuthUserQuery, useGetManagerPropertiesQuery } from "@/state/api";
import { Property } from "@/types/prismaTypes";
import { AlertCircle, Building } from "lucide-react"; // Import Building for empty state

const PropertiesPageView = () => {
  const { data: authUser } = useGetAuthUserQuery();
  const {
    data: managerProperties,
    isLoading,
    error,
  } = useGetManagerPropertiesQuery(authUser?.cognitoInfo?.userId || "", {
    skip: !authUser?.cognitoInfo?.userId,
  });

  if (isLoading) return <Loading />;

  if (error)
    return (
      <div className="dashboard-container">
        <div className="flex flex-col items-center justify-center py-12 bg-card border border-border rounded-xl shadow-md">
          <AlertCircle className="w-12 h-12 text-destructive mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Lỗi khi tải căn hộ
          </h3>
          <p className="text-muted-foreground text-center">
            Không thể tải danh sách căn hộ của bạn. Vui lòng thử lại sau.
          </p>
        </div>
      </div>
    );

  return (
    <div className="dashboard-container">
      <Header
        title="Bất động sản của tôi"
        subtitle="Xem và quản lý danh sách bất động sản của bạn"
      />

      {!managerProperties || managerProperties.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-8 text-center shadow-md">
          <Building className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Bạn chưa quản lý bất động sản nào
          </h3>
          <p className="text-muted-foreground">
            Hãy thêm căn hộ đầu tiên của bạn để bắt đầu quản lý!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {managerProperties?.map((property: Property) => (
            <Card
              key={property.id}
              property={property}
              isFavorite={false}
              onFavoriteToggle={() => {}}
              showFavoriteButton={false}
              propertyLink={`/managers/properties/${property.id}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PropertiesPageView;
