import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact",
};

const services = [
  { title: "Psychotherapy", href: "/psychotherapy" },
  {
    title: "Sport Psychology & Mental Performance Coaching",
    href: "/sport-performance-psychology",
  },
  { title: "Consulting", href: "/consulting" },
];

export default function ContactPage() {
  return (
    <PageLayout>
      <section className="page-intro">
        <PageHeader label="Contact" title="We’d love to hear from you" />
        <p className="prose-copy">
          To schedule a discovery call with Dr. Varzeas, please feel free to
          reach out here. If you’re interested in learning more about a
          specific service, please use the buttons below. Thank you!
        </p>
        <div className="flex flex-wrap gap-3">
          {services.map((service) => (
            <Button
              nativeButton={false}
              key={service.href}
              variant="outline"
              render={<Link href={service.href} />}
            >
              {service.title}
            </Button>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-title">Contact information</h2>
        <div className="card-grid">
          <Card>
            <CardHeader>
              <CardTitle>Phone</CardTitle>
            </CardHeader>
            <CardContent>
              <a href="tel:5085564278" className="hover:underline">
                (508) 556-4278
              </a>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Email</CardTitle>
            </CardHeader>
            <CardContent>
              <a href="mailto:kelsey@endure-well.com" className="hover:underline">
                kelsey@endure-well.com
              </a>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageLayout>
  );
}
