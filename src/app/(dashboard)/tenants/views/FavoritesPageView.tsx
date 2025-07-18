"use client";

import Card from "@/components/Card";
import Header from "@/components/Header";
import Loading from "@/components/Loading";
import {
  useGetAuthUserQuery,
  useGetPropertiesQuery,
  useGetTenantQuery,
} from "@/state/api";
import { Property } from "@/types/prismaTypes";
import { AlertCircle, HeartOff } from "lucide-react"; // Import HeartOff for empty state

const FavoritesPageView = () => {
  const { data: authUser } = useGetAuthUserQuery();
  const { data: tenant } = useGetTenantQuery(
    authUser?.cognitoInfo?.userId || "",
    {
      skip: !authUser?.cognitoInfo?.userId,
    }
  );
  const {
    data: favoriteProperties,
    isLoading,
    error,
  } = useGetPropertiesQuery(
    { favoriteIds: tenant?.favorites?.map((fav: { id: number }) => fav.id) },
    { skip: !tenant?.favorites || tenant?.favorites.length === 0 }
  );

  if (isLoading) return <Loading />;

  if (error)
    return (
      <div className="dashboard-container">
        <div className="flex flex-col items-center justify-center py-12 bg-card border border-border rounded-xl shadow-md">
          <AlertCircle className="w-12 h-12 text-destructive mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Lỗi khi tải danh sách yêu thích
          </h3>
          <p className="text-muted-foreground text-center">
            Không thể tải danh sách căn hộ yêu thích của bạn. Vui lòng thử lại
            sau.
          </p>
        </div>
      </div>
    );

  return (
    <div className="dashboard-container">
      <Header
        title="Các căn hộ sản yêu thích"
        subtitle="Duyệt và quản lý danh sách các căn hộ đã lưu của bạn"
      />

      {!favoriteProperties || favoriteProperties.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-8 text-center shadow-md">
          <HeartOff className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Không có căn hộ yêu thích
          </h3>
          <p className="text-muted-foreground">
            Bạn chưa có bất kỳ căn hộ yêu thích nào. Hãy khám phá và thêm những
            ngôi nhà bạn thích!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteProperties?.map((property: Property) => (
            <Card
              key={property.id}
              property={property}
              isFavorite={true}
              onFavoriteToggle={() => {}}
              showFavoriteButton={false}
              propertyLink={`/tenants/residences/${property.id}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPageView;
