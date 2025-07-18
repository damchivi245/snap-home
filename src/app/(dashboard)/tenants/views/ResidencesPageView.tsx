"use client";

import Card from "@/components/Card";
import Header from "@/components/Header";
import Loading from "@/components/Loading";
import {
  useGetAuthUserQuery,
  useGetCurrentResidencesQuery,
  useGetTenantQuery,
} from "@/state/api";
import { Property } from "@/types/prismaTypes";
import { AlertCircle, ImageOffIcon as HomeOff } from "lucide-react"; // Import HomeOff for empty state

const ResidencesPageView = () => {
  const { data: authUser } = useGetAuthUserQuery();
  const { data: tenant } = useGetTenantQuery(
    authUser?.cognitoInfo?.userId || "",
    {
      skip: !authUser?.cognitoInfo?.userId,
    }
  );
  const {
    data: currentResidences,
    isLoading,
    error,
  } = useGetCurrentResidencesQuery(authUser?.cognitoInfo?.userId || "", {
    skip: !authUser?.cognitoInfo?.userId,
  });

  if (isLoading) return <Loading />;

  if (error)
    return (
      <div className="dashboard-container">
        <div className="flex flex-col items-center justify-center py-12 bg-card border border-border rounded-xl shadow-md">
          <AlertCircle className="w-12 h-12 text-destructive mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Lỗi khi tải nơi ở hiện tại
          </h3>
          <p className="text-muted-foreground text-center">
            Không thể tải danh sách nơi ở hiện tại của bạn. Vui lòng thử lại
            sau.
          </p>
        </div>
      </div>
    );

  return (
    <div className="dashboard-container">
      <Header
        title="Nơi ở hiện tại"
        subtitle="Xem và quản lý không gian sống hiện tại của bạn"
      />

      {!currentResidences || currentResidences.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-8 text-center shadow-md">
          <HomeOff className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Không có nơi ở hiện tại
          </h3>
          <p className="text-muted-foreground">
            Bạn chưa có bất kỳ căn hộ nào đang thuê. Hãy tìm kiếm ngôi nhà mơ
            ước của bạn!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentResidences?.map(
            (
              property: Property // Added any type for property for now, assuming it matches CardProps
            ) => (
              <Card
                key={property.id}
                property={property}
                isFavorite={
                  tenant?.favorites?.some(
                    (fav: { id: number }) => fav.id === property.id
                  ) || false
                }
                onFavoriteToggle={() => {}}
                showFavoriteButton={false}
                propertyLink={`/tenants/residences/${property.id}`}
              />
            )
          )}
        </div>
      )}
    </div>
  );
};

export default ResidencesPageView;
