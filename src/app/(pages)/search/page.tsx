import React, { Suspense } from "react";
import SearchPageView from "./views/SearchPageView";
import Loading from "@/components/Loading";

const page = () => {
  return (
    <Suspense fallback={<Loading />}>
      <SearchPageView />
    </Suspense>
  );
};

export default page;
