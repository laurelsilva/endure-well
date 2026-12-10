import Link from "next/link";

import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="site-container flex flex-col gap-8 py-12 sm:py-16">
        <div className="flex flex-col gap-8 text-sm sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-3">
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
          <div className="flex flex-col gap-3 sm:items-end">
            <Link href="/privacy-practices" className="hover:underline">
              Privacy Practices
            </Link>
            <Link href="/no-surprise-act" className="hover:underline">
              No Surprises Act
            </Link>
          </div>
        </div>
        <Separator />
        <p className="text-sm text-muted-foreground">© EndureWell</p>
      </div>
    </footer>
  );
}
