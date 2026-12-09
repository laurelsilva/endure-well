import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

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
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          We’d Love to Hear from You!
        </h1>
        <p className="leading-8">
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

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Contact Information:
        </h2>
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
      </section>
    </div>
  );
}