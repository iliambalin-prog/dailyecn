import * as React from "react";

import { cn } from "@/lib/utils";

function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full max-w-3xl px-4 sm:px-6", className)}
      {...props}
    />
  );
}

export { Container };
