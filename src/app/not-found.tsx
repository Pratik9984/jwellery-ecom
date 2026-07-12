import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center bg-white px-6 text-center select-none">
      <div className="max-w-md space-y-6">
        <div className="flex justify-center">
          <div className="p-4 rounded-full bg-secondary/35 border border-steel/10 animate-pulse">
            <Compass className="h-10 w-10 text-ink stroke-[1.2]" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            Page Not Found
          </h1>
          <p className="text-sm font-mono text-steel uppercase tracking-wider text-[10px]">
            Error Code 404 &middot; Collection Not Found
          </p>
        </div>

        <p className="text-xs text-steel/80 max-w-xs mx-auto leading-relaxed">
          The jewellery collection or page you are trying to access does not exist or has been moved.
        </p>

        <div className="pt-2">
          <Link
            href="/shop"
            className="inline-block rounded-lg bg-ink hover:bg-black text-white px-6 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Explore Collections
          </Link>
        </div>
      </div>
    </div>
  );
}
