import Link from "next/link";

import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <a
              href="mailto:kelsey@endure-well.com"
              className="hover:underline"
            >
              kelsey@endure-well.com
            </a>
            <a href="tel:5085564278" className="hover:underline">
              (508) 556-4278
            </a>
          </div>
          <div className="flex flex-col gap-1 sm:items-end">
            <Link href="/privacy-practices" className="hover:underline">
              Privacy Practices
            </Link>
            <Link href="/no-surprise-act" className="hover:underline">
              No Surprise Act
            </Link>
          </div>
        </div>
        <Separator />
        <p className="text-sm text-muted-foreground">© EndureWell</p>
      </div>
    </footer>
  );
}