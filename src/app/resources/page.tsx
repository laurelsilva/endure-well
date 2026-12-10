import type { Metadata } from "next";

import { PageHeader, PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Resources",
};

const resources = [
  {
    title: "Eating disorders and sport culture",
    href: "/s/MAHPERD1.pdf",
  },
  {
    title: "Athletes and eating disorders",
    href: "/s/MAHPERD2.pdf",
  },
];

export default function ResourcesPage() {
  return (
    <PageLayout>
      <section className="page-intro">
        <PageHeader label="Resources" title="Learn more" />
        <div className="card-grid">
          {resources.map((resource) => (
            <Card key={resource.href}>
              <CardHeader>
                <CardTitle as="h2">{resource.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  nativeButton={false}
                  variant="outline"
                  render={<a href={resource.href} target="_blank" rel="noreferrer" />}
                >
                  View worksheet
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
