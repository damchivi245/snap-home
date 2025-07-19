"use client";

import ApplicationCard from "@/components/ApplicationCard";
import Header from "@/components/Header";
import Loading from "@/components/Loading";
import { useGetApplicationsQuery, useGetAuthUserQuery } from "@/state/api";
import {
  CircleCheckBig,
  Clock,
  Download,
  XCircle,
  FileText,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Filter,
} from "lucide-react";
import { useState } from "react";

const ApplicationsPageView = () => {
  const { data: authUser } = useGetAuthUserQuery();
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const {
    data: applications,
    isLoading,
    isError,
  } = useGetApplicationsQuery({
    userId: authUser?.cognitoInfo?.userId,
    userType: "tenant",
  });
  console.log("applications", applications);
  if (isLoading) return <Loading />;
  if (isError || !applications)
    return (
      <div className="dashboard-container">
        <div className="flex flex-col items-center justify-center py-12">
          <AlertCircle className="w-12 h-12 mb-4 text-destructive" />
          <h3 className="mb-2 text-lg font-semibold text-foreground">
            Lỗi khi tải đơn ứng tuyển
          </h3>
          <p className="text-center text-muted-foreground">
            Không thể tải danh sách đơn ứng tuyển. Vui lòng thử lại sau.
          </p>
        </div>
      </div>
    );

  const filteredApplications = applications?.filter((app) => {
    if (statusFilter === "all") return true;
    return app.status.toLowerCase() === statusFilter.toLowerCase();
  });

  const getStatusStats = () => {
    const stats = {
      total: applications?.length || 0,
      approved:
        applications?.filter((app) => app.status === "Approved").length || 0,
      pending:
        applications?.filter((app) => app.status === "Pending").length || 0,
      denied:
        applications?.filter((app) => app.status === "Denied").length || 0,
    };
    return stats;
  };

  const stats = getStatusStats();

  return (
    <div className="dashboard-container">
      <Header
        title="Đơn ứng tuyển"
        subtitle="Theo dõi và quản lý các đơn ứng tuyển thuê nhà của bạn"
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 mb-8 md:grid-cols-4">
        <div className="p-4 border bg-card border-border rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Tổng đơn</p>
              <p className="text-2xl font-bold text-foreground">
                {stats.total}
              </p>
            </div>
            <FileText className="w-8 h-8 text-primary" />
          </div>
        </div>
        <div className="p-4 border bg-card border-border rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Đã duyệt</p>
              <p className="text-2xl font-bold text-green-600">
                {stats.approved}
              </p>
            </div>
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <div className="p-4 border bg-card border-border rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Chờ duyệt</p>
              <p className="text-2xl font-bold text-yellow-600">
                {stats.pending}
              </p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
        <div className="p-4 border bg-card border-border rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Từ chối</p>
              <p className="text-2xl font-bold text-red-600">{stats.denied}</p>
            </div>
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 mb-6 border bg-card border-border rounded-xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">
              Lọc theo trạng thái:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { value: "all", label: "Tất cả", count: stats.total },
              { value: "approved", label: "Đã duyệt", count: stats.approved },
              { value: "pending", label: "Chờ duyệt", count: stats.pending },
              { value: "denied", label: "Từ chối", count: stats.denied },
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setStatusFilter(filter.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  statusFilter === filter.value
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-accent text-accent-foreground hover:bg-accent/80"
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications?.length === 0 ? (
          <div className="p-8 text-center border bg-card border-border rounded-xl">
            <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              Không có đơn ứng tuyển
            </h3>
            <p className="text-muted-foreground">
              {statusFilter === "all"
                ? "Bạn chưa có đơn ứng tuyển nào."
                : `Không có đơn ứng tuyển nào với trạng thái "${
                    statusFilter === "approved"
                      ? "Đã duyệt"
                      : statusFilter === "pending"
                      ? "Chờ duyệt"
                      : "Từ chối"
                  }".`}
            </p>
          </div>
        ) : (
          filteredApplications?.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              userType="renter"
            >
              <div className="p-4 border-t border-border bg-accent/30">
                <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
                  {/* Status Message */}
                  <div className="flex-1">
                    {application.status === "Approved" ? (
                      <div className="flex items-start gap-3 p-4 border border-green-200 bg-green-50 rounded-xl">
                        <CircleCheckBig className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="mb-1 font-semibold text-green-800">
                            Đơn ứng tuyển đã được duyệt
                          </p>
                          <p className="text-sm text-green-700">
                            Bạn đang thuê căn hộ này đến ngày{" "}
                            <span className="font-semibold">
                              {new Date(
                                application.lease?.endDate
                              ).toLocaleDateString("vi-VN")}
                            </span>
                          </p>
                        </div>
                      </div>
                    ) : application.status === "Pending" ? (
                      <div className="flex items-start gap-3 p-4 border border-yellow-200 bg-yellow-50 rounded-xl">
                        <Clock className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="mb-1 font-semibold text-yellow-800">
                            Đang chờ phê duyệt
                          </p>
                          <p className="text-sm text-yellow-700">
                            Đơn ứng tuyển của bạn đang được xem xét. Chúng tôi
                            sẽ thông báo kết quả sớm nhất.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-3 p-4 border border-red-200 bg-red-50 rounded-xl">
                        <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="mb-1 font-semibold text-red-800">
                            Đơn ứng tuyển bị từ chối
                          </p>
                          <p className="text-sm text-red-700">
                            Rất tiếc, đơn ứng tuyển của bạn không được chấp
                            nhận. Hãy thử ứng tuyển các căn hộ khác.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <button className="flex items-center gap-2 px-6 py-3 font-medium transition-all duration-200 shadow-md bg-primary text-primary-foreground hover:bg-primary-500 rounded-xl hover:shadow-lg whitespace-nowrap">
                    <Download className="w-5 h-5" />
                    Tải hợp đồng
                  </button>
                </div>

                {/* Additional Info */}
                <div className="flex items-center gap-4 pt-4 mt-4 text-sm border-t border-border text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Ngày nộp:{" "}
                      {new Date(
                        application.applicationDate || ""
                      ).toLocaleDateString("vi-VN")}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="w-4 h-4" />
                    <span>Mã đơn: #{application.id}</span>
                  </div>
                </div>
              </div>
            </ApplicationCard>
          ))
        )}
      </div>
    </div>
  );
};

export default ApplicationsPageView;
