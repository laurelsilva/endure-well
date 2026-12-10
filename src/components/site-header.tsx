import Link from "next/link";
import { MenuIcon } from "lucide-react";

import { contactLink, navGroups } from "@/lib/nav";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="site-container flex min-h-20 items-center justify-between gap-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          EndureWell
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navGroups.map((group) => (
            <DropdownMenu key={group.title}>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="sm" />}
              >
                {group.title}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72">
                {group.links.map((link) => (
                  <DropdownMenuItem
                    key={link.href}
                    render={<Link href={link.href} />}
                  >
                    {link.title}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <Button nativeButton={false} variant="ghost" size="sm" render={<Link href={contactLink.href} />}>
            {contactLink.title}
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger
            aria-label="Open menu"
            render={<Button variant="ghost" size="icon" className="lg:hidden" />}
          >
            <MenuIcon aria-hidden="true" />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent side="right" className="overflow-y-auto overscroll-contain">
            <SheetHeader>
              <SheetTitle>EndureWell</SheetTitle>
            </SheetHeader>
            <nav aria-label="Primary" className="flex flex-col gap-4 px-4 pb-6">
              {navGroups.map((group) => (
                <div key={group.title} className="flex flex-col gap-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {group.title}
                  </p>
                  {group.links.map((link) => (
                    <SheetClose
                      key={link.href}
                      nativeButton={false}
                      role="link"
                      render={<Link href={link.href} />}
                      className="py-2 text-sm leading-6 hover:underline"
                    >
                      {link.title}
                    </SheetClose>
                  ))}
                </div>
              ))}
              <SheetClose
                nativeButton={false}
                role="link"
                render={<Link href={contactLink.href} />}
                className="py-2 text-sm leading-6 font-medium hover:underline"
              >
                {contactLink.title}
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
