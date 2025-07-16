"use client";

import { NAVBAR_HEIGHT } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "aws-amplify/auth";
import { Bell, MessageCircle, PlusIcon, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { SidebarTrigger } from "./ui/sidebar";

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
      className={`fixed top-0 left-0 z-50 w-full shadow-xl h-[${NAVBAR_HEIGHT}px]`}
    >
      <div className="flex items-center justify-between w-full px-8 py-3 bg-foreground text-muted">
        <div className="flex items-center gap-4 md:gap-6">
          {isDashboard && (
            <>
              <div className="sm:hidden ">
                <SidebarTrigger />
              </div>
            </>
          )}
          <Link href={"/"} className="cursor-pointer " scroll={false}>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.svg"
                alt="SnapHome Logo"
                width={24}
                height={24}
                className="size-6"
              />
              <div className="text-xl font-bold">
                SNAP
                <span className="font-light text-primary">HOME</span>
              </div>
            </div>
          </Link>
          {isDashboard && authUser && (
            <Button
              variant={"secondary"}
              className="md:ml-4"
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
                  <PlusIcon className="size-4" />
                  <span className="hidden md:block mr-2">Add new property</span>
                </>
              ) : (
                <>
                  {" "}
                  <Search className="size-4" />
                  <span className="hidden md:block mr-2">Search property</span>
                </>
              )}
            </Button>
          )}
        </div>
        {!isDashboard && (
          <p className="hidden text-primary-200 md:block">
            Discover your rental apartment with our advanced search
          </p>
        )}
        <div className="flex items-center gap-5">
          {authUser ? (
            <>
              <div className="relative hidden md:block">
                <MessageCircle className="size-6 cursor-pointer text-secondary hover:text-secondary/60" />
                <span className="absolute top-0 left-0 size-2 bg-primary rounded-full"></span>
              </div>
              <div className="relative hidden md:block">
                <Bell className="size-6 cursor-pointer text-secondary hover:text-secondary/60" />
                <span className="absolute top-0 left-0 size-2 bg-primary rounded-full"></span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 focus:outline-none">
                  <Avatar>
                    <AvatarImage src={authUser.userInfo?.image} />
                    <AvatarFallback className="text-primary">
                      {authUser.userRole?.[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <p className="text-primary-300 hidden md:block">
                    {authUser.userInfo?.name || "Unknown"}
                  </p>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white text-primary">
                  <DropdownMenuItem
                    className="cursor-pointer hover:!bg-primary hover:!text-primary-200 font-bold"
                    onClick={() =>
                      router.push(
                        authUser.userRole?.toLowerCase() === "manager"
                          ? "/managers/properties"
                          : "/tenants/favorites",
                        { scroll: false }
                      )
                    }
                  >
                    Go to dashboard
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-primary-200" />
                  <DropdownMenuItem
                    className="cursor-pointer hover:!bg-primary hover:!text-primary-200"
                    onClick={() =>
                      router.push(
                        `/${authUser.userRole.toLowerCase()}s/settings`,
                        { scroll: false }
                      )
                    }
                  >
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer hover:!bg-primary hover:!text-primary-200"
                    onClick={handleSignOut}
                  >
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href={"/signin"}>
                <Button
                  className="flex items-center justify-between"
                  variant={"outline"}
                >
                  Sign In
                </Button>
              </Link>
              <Link href={"/signup"}>
                <Button className="flex items-center justify-between">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
