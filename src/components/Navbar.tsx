"use client";

import { NAVBAR_HEIGHT } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "aws-amplify/auth";
import {
  Bell,
  MessageCircle,
  PlusIcon,
  Search,
  Settings,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { SidebarTrigger } from "./ui/sidebar";
import { Badge } from "./ui/badge";

const Navbar = () => {
  const { data: authUser } = useGetAuthUserQuery();
  const router = useRouter();
  const pathName = usePathname();
  const isDashboard =
    pathName.includes("/managers") || pathName.includes("/tenants");

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  return (
    <div
      className={`fixed top-0 left-0 z-50 w-full backdrop-blur-md bg-background/95 border-b border-border h-[${NAVBAR_HEIGHT}px]`}
    >
      <div className="flex items-center justify-between w-full px-4 py-3 sm:px-6 lg:px-8">
        {/* Left Section */}
        <div className="flex items-center gap-4 md:gap-6">
          {isDashboard && (
            <div className="sm:hidden">
              <SidebarTrigger />
            </div>
          )}

          <Link href={"/"} className="cursor-pointer group" scroll={false}>
            <div className="flex items-center gap-3 transition-transform group-hover:scale-105">
              <div className="p-2 shadow-lg bg-primary rounded-xl">
                <Image
                  src="/images/logo.svg"
                  alt="SnapHome Logo"
                  width={20}
                  height={20}
                  className="size-5 filter brightness-0 invert"
                />
              </div>
              <div className="text-xl font-bold text-foreground">
                SNAP
                <span className="font-light text-primary">HOME</span>
              </div>
            </div>
          </Link>

          {isDashboard && authUser && (
            <Button
              variant="default"
              size="sm"
              className="transition-all duration-200 shadow-md bg-primary hover:bg-primary-500 text-primary-foreground hover:shadow-lg"
              onClick={() =>
                router.push(
                  authUser.userRole?.toLowerCase() === "manager"
                    ? "/managers/new-property"
                    : "/search"
                )
              }
            >
              {authUser.userRole?.toLowerCase() === "manager" ? (
                <>
                  <PlusIcon className="mr-2 size-4" />
                  <span className="hidden md:inline">Thêm căn hộ mới</span>
                </>
              ) : (
                <>
                  <Search className="mr-2 size-4" />
                  <span className="hidden md:inline">Tìm kiếm căn hộ</span>
                </>
              )}
            </Button>
          )}
        </div>

        {/* Center Section */}
        {!isDashboard && (
          <div className="hidden lg:block">
            <p className="font-medium text-muted-foreground">
              Khám phá căn hộ cho thuê với công cụ tìm kiếm thông minh
            </p>
          </div>
        )}

        {/* Right Section */}
        <div className="flex items-center gap-5">
          {authUser ? (
            <>
              {/* Notifications */}
              <div className="items-center hidden gap-3 md:flex">
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="relative p-2 rounded-full hover:bg-accent"
                  >
                    <MessageCircle className="size-5 text-muted-foreground" />
                    <Badge className="absolute flex items-center justify-center p-0 text-xs -top-1 -right-1 size-5 bg-destructive text-primary-foreground">
                      3
                    </Badge>
                  </Button>
                </div>
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="relative p-2 rounded-full hover:bg-accent"
                  >
                    <Bell className="size-5 text-muted-foreground" />
                    <Badge className="absolute flex items-center justify-center p-0 text-xs -top-1 -right-1 size-5 bg-destructive text-primary-foreground">
                      5
                    </Badge>
                  </Button>
                </div>
              </div>

              {/* User Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-3 px-3 py-1 transition-colors rounded-xl hover:bg-primary/10">
                  <Avatar className="size-8 ring-2 ring-primary-200">
                    <AvatarImage
                      src={authUser.userInfo?.image || "/placeholder.svg"}
                    />
                    <AvatarFallback className="font-semibold bg-primary text-primary-foreground">
                      {authUser.userRole?.[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden text-left md:block">
                    <p className="text-sm font-semibold text-foreground">
                      {authUser.userInfo?.name || "Người dùng"}
                    </p>
                    <p className="text-xs capitalize text-muted-foreground">
                      {authUser.userRole?.toLowerCase() === "manager"
                        ? "Quản lý"
                        : "Khách thuê"}
                    </p>
                  </div>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  className="w-56 p-2 border shadow-xl bg-popover border-border rounded-xl"
                  align="end"
                >
                  <div className="px-3 py-2 mb-2 border-b border-border">
                    <p className="font-semibold text-popover-foreground">
                      {authUser.userInfo?.name || "Người dùng"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {authUser.userInfo?.email}
                    </p>
                  </div>

                  <DropdownMenuItem
                    className="p-3 transition-colors rounded-lg cursor-pointer hover:bg-primary-200/20"
                    onClick={() =>
                      router.push(
                        authUser.userRole?.toLowerCase() === "manager"
                          ? "/managers/properties"
                          : "/tenants/favorites",
                        { scroll: false }
                      )
                    }
                  >
                    <LayoutDashboard className="mr-3 size-4 text-primary" />
                    <span className="font-medium text-popover-foreground">
                      Bảng điều khiển
                    </span>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    className="p-3 transition-colors rounded-lg cursor-pointer hover:bg-accent"
                    onClick={() =>
                      router.push(
                        `/${authUser.userRole.toLowerCase()}s/settings`,
                        { scroll: false }
                      )
                    }
                  >
                    <Settings className="mr-3 size-4 text-muted-foreground" />
                    <span className="text-popover-foreground">Cài đặt</span>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator className="my-2 bg-border" />

                  <DropdownMenuItem
                    className="p-3 transition-colors rounded-lg cursor-pointer hover:bg-destructive/10 text-destructive"
                    onClick={handleSignOut}
                  >
                    <LogOut className="mr-3 size-4" />
                    <span>Đăng xuất</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link href={"/signin"}>
                <Button
                  variant="ghost"
                  className="font-medium transition-colors text-foreground hover:text-primary hover:bg-primary-200/20"
                >
                  Đăng nhập
                </Button>
              </Link>
              <Link href={"/signup"}>
                <Button className="font-medium transition-all duration-200 shadow-md bg-primary hover:bg-primary-500 text-primary-foreground hover:shadow-lg">
                  Đăng ký
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
