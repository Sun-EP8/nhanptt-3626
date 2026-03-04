import { Suspense } from "react";
import { PageLoader } from "./PageLoader";

export const Loadable = (Component: React.ComponentType) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);
