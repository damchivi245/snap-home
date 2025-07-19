"use client";

import ApplicationCard from "@/components/ApplicationCard";
import Header from "@/components/Header";
import Loading from "@/components/Loading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useGetApplicationsQuery,
  useGetAuthUserQuery,
  useUpdateApplicationStatusMutation,
} from "@/state/api";
import {
  CircleCheckBig,
  Download,
  FileText,
  Home,
  AlertCircle,
  Clock,
  XCircle,
  CheckCircle2,
} from "lucide-react"; // Added more icons for better UI
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button"; // Import Button component

const ApplicationsPageView = () => {
  const { data: authUser } = useGetAuthUserQuery();
  const [activeTab, setActiveTab] = useState("all");
  const {
    data: applications,
    isLoading,
    isError,
  } = useGetApplicationsQuery(
    {
      userId: authUser?.cognitoInfo?.userId,
      userType: "manager",
    },
    {
      skip: !authUser?.cognitoInfo?.userId,
    }
  );
  const [updateApplicationStatus] = useUpdateApplicationStatusMutation();

  const handleStatusChange = async (id: number, status: string) => {
    await updateApplicationStatus({ id, status });
  };

  if (isLoading) return <Loading />;

  if (isError || !applications)
    return (
      <div className="dashboard-container">
        <div className="flex flex-col items-center justify-center py-12 border shadow-md bg-card border-border rounded-xl">
          <AlertCircle className="w-12 h-12 mb-4 text-destructive" />
          <h3 className="mb-2 text-lg font-semibold text-foreground">
            Lỗi khi tải đơn thuê nhà
          </h3>
          <p className="text-center text-muted-foreground">
            Không thể tải danh sách đơn thuê nhà. Vui lòng thử lại sau.
          </p>
        </div>
      </div>
    );

  const filteredApplications = applications?.filter((application) => {
    if (activeTab === "all") return true;
    return application.status.toLowerCase() === activeTab;
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "Approved":
        return {
          label: "Đã duyệt",
          bgColor: "bg-green-50 border border-green-200",
          textColor: "text-green-800",
          icon: (
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
          ),
          message: "Đơn thuê nhà này đã được duyệt.",
        };
      case "Denied":
        return {
          label: "Từ chối",
          bgColor: "bg-red-50 border border-red-200",
          textColor: "text-white",
          icon: (
            <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          ),
          message: "Đơn thuê nhà này đã bị từ chối.",
        };
      default: // Pending
        return {
          label: "Chờ duyệt",
          bgColor: "bg-yellow-50 border border-yellow-200",
          textColor: "text-yellow-800",
          icon: (
            <Clock className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          ),
          message: "Đơn thuê nhà này đang chờ xem xét.",
        };
    }
  };

  return (
    <div className="dashboard-container">
      <Header
        title="Đơn thuê nhà"
        subtitle="Xem và quản lý các đơn thuê nhà cho các căn hộ của bạn"
      />
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full my-5"
      >
        <TabsList className="grid w-full grid-cols-4 p-1 border rounded-lg bg-accent/50 border-border">
          <TabsTrigger
            value="all"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm data-[state=active]:border-primary/20 text-muted-foreground hover:text-foreground transition-colors"
          >
            Tất cả
          </TabsTrigger>
          <TabsTrigger
            value="pending"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm data-[state=active]:border-primary/20 text-muted-foreground hover:text-foreground transition-colors"
          >
            Chờ duyệt
          </TabsTrigger>
          <TabsTrigger
            value="approved"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm data-[state=active]:border-primary/20 text-muted-foreground hover:text-foreground transition-colors"
          >
            Đã duyệt
          </TabsTrigger>
          <TabsTrigger
            value="denied"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm data-[state=active]:border-primary/20 text-muted-foreground hover:text-foreground transition-colors"
          >
            Từ chối
          </TabsTrigger>
        </TabsList>
        {["all", "pending", "approved", "denied"].map((tab) => (
          <TabsContent key={tab} value={tab} className="w-full mt-5">
            {filteredApplications.length === 0 ? (
              <div className="p-8 text-center border shadow-md bg-card border-border rounded-xl">
                <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Không có đơn thuê nhà
                </h3>
                <p className="text-muted-foreground">
                  {activeTab === "all"
                    ? "Bạn chưa có đơn thuê nhà nào cho căn hộ của mình."
                    : `Không có đơn thuê nhà nào với trạng thái "${
                        activeTab === "approved"
                          ? "Đã duyệt"
                          : activeTab === "pending"
                          ? "Chờ duyệt"
                          : "Từ chối"
                      }".`}
                </p>
              </div>
            ) : (
              filteredApplications.map((application) => {
                const statusConfig = getStatusConfig(application.status);
                return (
                  <ApplicationCard
                    key={application.id}
                    application={application}
                    userType="manager"
                  >
                    <div className="p-4 border-t border-border bg-accent/30">
                      <div className="flex flex-col items-start justify-between gap-4 lg:items-center">
                        {/* Status Message */}
                        <div className="flex-1 w-full">
                          <div
                            className={`flex items-start gap-3 p-4 rounded-xl ${statusConfig.bgColor} ${statusConfig.textColor}`}
                          >
                            {statusConfig.icon}
                            <div>
                              <p className="mb-1 font-semibold">
                                Đơn thuê nhà nộp vào ngày{" "}
                                <span className="font-semibold">
                                  {new Date(
                                    application.applicationDate
                                  ).toLocaleDateString("vi-VN")}
                                </span>
                              </p>
                              <p className="text-sm">{statusConfig.message}</p>
                            </div>
                          </div>
                        </div>
                        {/* Action Buttons */}
                        <div className="flex flex-col w-full gap-2 sm:flex-row">
                          <Link
                            href={`/managers/properties/${application.property.id}`}
                            scroll={false}
                          >
                            <Button
                              variant="outline"
                              className="flex items-center w-full gap-2 bg-transparent border-border text-foreground hover:bg-accent hover:text-foreground"
                            >
                              <Home className="w-4 h-4" />
                              <span>Chi tiết căn hộ</span>
                            </Button>
                          </Link>
                          {application.status === "Approved" && (
                            <Button
                              variant="default"
                              className="flex items-center gap-2 bg-primary hover:bg-primary-500 text-primary-foreground"
                            >
                              <Download className="w-4 h-4" />
                              <span>Tải xuống hợp đồng</span>
                            </Button>
                          )}
                          {application.status === "Pending" && (
                            <>
                              <Button
                                variant="default"
                                className="flex items-center gap-2 text-white bg-green-600 hover:bg-green-700"
                                onClick={() =>
                                  handleStatusChange(application.id, "Approved")
                                }
                              >
                                <CircleCheckBig className="w-4 h-4" />
                                <span>Duyệt</span>
                              </Button>
                              <Button
                                className="flex items-center gap-2 text-white"
                                onClick={() =>
                                  handleStatusChange(application.id, "Denied")
                                }
                              >
                                <XCircle className="w-4 h-4" />
                                <span>Từ chối</span>
                              </Button>
                            </>
                          )}
                          {application.status === "Denied" && (
                            <Button
                              variant="outline"
                              className="flex items-center w-full gap-2 bg-transparent border-border text-foreground hover:bg-accent hover:text-foreground"
                            >
                              <FileText className="w-4 h-4" />
                              <span>Liên hệ người thuê</span>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </ApplicationCard>
                );
              })
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default ApplicationsPageView;
