import React, { Suspense } from "react";
import SearchPageView from "./views/SearchPageView";

const page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchPageView />
    </Suspense>
  );
};

export default page;
