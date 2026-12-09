import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Resources",
};

const resources = [
  {
    title: "Eating Disorders and Sport Culture",
    href: "/s/MAHPERD1.pdf",
  },
  {
    title: "Athletes and Eating Disorders",
    href: "/s/MAHPERD2.pdf",
  },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-6">
        <h1 className="text-4xl font-semibold tracking-tight">Learn More.</h1>
        <div className="flex flex-col gap-4">
          {resources.map((resource) => (
            <Card key={resource.href}>
              <CardHeader>
                <CardTitle>{resource.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  nativeButton={false}
                  variant="outline"
                  render={<a href={resource.href} target="_blank" rel="noreferrer" />}
                >
                  Worksheet
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}