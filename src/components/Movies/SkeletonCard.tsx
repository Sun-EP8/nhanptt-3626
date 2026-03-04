import { Card, CardBody, CardFooter, Skeleton } from "@heroui/react";
export const SkeletonCard = () => (
  <Card className="w-full h-full bg-black/40">
    <CardBody className="overflow-hidden p-0 relative">
      <Skeleton className="w-full h-64 rounded-lg" />
    </CardBody>
    <CardFooter className="flex-col items-start gap-2 p-4">
      <Skeleton className="h-4 w-3/4 rounded-lg" />
      <Skeleton className="h-3 w-1/2 rounded-lg" />
    </CardFooter>
  </Card>
);
