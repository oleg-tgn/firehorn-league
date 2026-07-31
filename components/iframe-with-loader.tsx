"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type Props = React.IframeHTMLAttributes<HTMLIFrameElement>;

export default function IframeWithLoader({ className, ...props }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-zinc-100">
          <Loader2 className="size-8 animate-spin text-zinc-400" />
        </div>
      )}
      <iframe
        {...props}
        className={cn(className, !loaded && "invisible")}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
