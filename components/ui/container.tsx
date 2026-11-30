import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export type ContainerProps = ComponentProps<"div">;

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-[calc(100%-2.5rem)] max-w-container", className)}
      {...props}
    />
  );
}
