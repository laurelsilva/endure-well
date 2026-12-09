import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    title: "Psychotherapy",
    href: "/psychotherapy",
    description:
      "Our psychotherapy services help clients improve their understanding of themselves and their circumstances. We aim to assist our clients in cultivating more acceptance and courage to live a more fulfilling, deliberate, and meaningful life.",
  },
  {
    title: "Sport Psychology & Mental Performance Coaching",
    href: "/sport-performance-psychology",
    description:
      "EndureWell supports athletes, teams, and coaches to address the psychological aspects of training and competition to foster confidence and self-efficacy in sport and daily living.",
  },
  {
    title: "Consulting",
    href: "/consulting",
    description:
      "EndureWell’s consulting goal is to help groups, organizations, and institutions build sustainable cultures where mental health is valued.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Helping create positive life change
          </h1>
          <p className="text-lg text-muted-foreground">Welcome!</p>
        </div>
        <div className="flex max-w-3xl flex-col gap-4 text-lg leading-8">
          <p>
            I am Dr. Kelsey A. Varzeas, and my hope is to empower you to
            navigate life’s challenges with confidence and self-compassion.
            Through a client-centered approach, I strive to create spaces where
            personal growth and positive change can flourish.
          </p>
          <p>
            Thank you for letting me be a part of your journey. I am so glad
            you’re here!
          </p>
        </div>
        <div>
          <Button nativeButton={false} render={<Link href="/meet-kelsey" />}>
            Meet Dr. Kelsey A. Varzeas, PhD, LMHC, CMPC
          </Button>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-3xl font-semibold tracking-tight">How we help</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.href} className="flex flex-col">
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <CardDescription className="text-base leading-7">
                  {service.description}
                </CardDescription>
                <div className="mt-auto">
                  <Button nativeButton={false} variant="outline" render={<Link href={service.href} />}>
                    Learn more
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <Button nativeButton={false} size="lg" render={<Link href="/contact" />}>
          Schedule a discovery Call
        </Button>
      </section>
    </div>
  );
}