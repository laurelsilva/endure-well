import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Sport Psychology & Mental Performance Coaching",
};

const focusAreas = [
  [
    "Confidence & courage",
    "Imagery/visualization",
    "Concentration & focus",
    "Self-talk",
    "Stress management",
    "Performance anxiety",
  ],
  [
    "Relaxation",
    "Burnout",
    "Navigating setbacks",
    "Goal setting",
    "Overcoming adversity",
    "Fostering resilience",
  ],
  [
    "Communication",
    "Developing routines",
    "Sustaining motivation",
    "Perfectionism",
    "Culture creation",
    "Emotional regulation",
  ],
];

const services = [
  "Individual Coaching",
  "Group Coaching",
  "Workshops",
  "CMPC Mentorship",
  "Coaches",
  "Race Support / Crew",
];

export default function SportPerformancePsychologyPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          Train your Brain - Elevate your Performance
        </h1>
        <div className="flex flex-col gap-4 leading-8">
          <p>
            Sport psychology and mental performance coaching is an effective,
            nonclinical alternative to traditional therapy focused on personal
            development, self-improvement, and goal achievement.
          </p>
          <p>
            Similar to the physical, technical, and tactical aspects of sport,
            the mental component of sport needs to be purposefully developed,
            honed, and crafted to achieve optimal performance. Optimal
            performance requires the ability to develop skills in practice and
            the ability to execute those skills during competition.
          </p>
          <p>
            Have questions? Please refer to our{" "}
            <Link href="/spmpc-faqs" className="underline underline-offset-4">
              Sport Psychology &amp; Mental Performance FAQs
            </Link>
            .
          </p>
        </div>
        <div>
          <Button nativeButton={false} render={<Link href="/contact" />}>
            Schedule a Discovery Call
          </Button>
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-4 leading-8">
        <p>
          Dr. Varzeas has extensive training in the application of psychological
          skills training to athletes and performers. Utilizing psychological
          principles of human performance, she assists individuals in
          identifying their potential while finding joy in the process. Dr.
          Varzeas views it as a privilege to collaborate with those she works
          with to ensure she is addressing the physical, psychological, and
          emotional needs of diverse populations.
        </p>
        <p>
          Dr. Varzeas has had the pleasure of working as a mental performance
          consultant since 2015. During her time in the field, she’s supported
          recreational, collegiate, sub-elite, elite, and Olympic-level athletes
          and performers. Although she specializes in working with those who
          identify as endurance or mountain athletes, Dr. Varzeas has worked
          with athletes and performers from over 20 different sports.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-3xl font-semibold tracking-tight">
          Areas of Potential Focus
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {focusAreas.map((column, index) => (
            <ul
              key={index}
              className="flex list-disc flex-col gap-2 pl-5 leading-7 text-muted-foreground"
            >
              {column.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-3xl font-semibold tracking-tight">
          Sport Psychology &amp; Mental Performance Services
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service}>
              <CardHeader>
                <CardTitle>{service}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}