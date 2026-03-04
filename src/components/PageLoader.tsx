import { Spinner } from "@heroui/react";

export const PageLoader = () => (
  <div className="flex h-[50vh] w-full items-center justify-center">
    <Spinner size="lg" color="danger" />
  </div>
);
