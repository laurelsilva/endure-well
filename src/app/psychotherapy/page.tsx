import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Psychotherapy for Athletes",
};

const focusAreas = [
  "Eating Disorders / Disordered Eating",
  "Depression",
  "Women’s Mental Health",
  "Psychological Impact of Injuries",
  "Body Image",
  "Psychology of Relative Energy Deficiency in Sports (REDs)",
  "Excessive Exercise / Exercise Dependence",
  "Life Stressors",
  "Anxiety",
  "Psychology of Overtraining Syndrome",
  "Confidence & Self-Esteem",
  "Relational Distress",
];

const steps = [
  {
    title: "Schedule a discovery call",
    description:
      "To begin, please schedule a free discovery call during which we will determine if we are a good therapeutic fit. During the consultation, we’ll speak about your reasons for seeking therapy, and I’ll answer any questions you may have!",
  },
  {
    title: "Meet for our first session",
    description:
      "The first session will be focused on getting to know you! I’ll leave space for you to share your history, current symptoms and past struggles, review our practice policies, and answer any questions you may have.",
  },
  {
    title: "Develop your goals",
    description:
      "Our second session is dedicated to establishing your treatment goals and developing your treatment plan. We will identify any barriers to achieving your goals and how treatment can work to reduce those barriers.",
  },
  {
    title: "Continued support",
    description:
      "I recommend meeting weekly with clients to continue developing rapport and build our relationship to work towards your goals. Throughout treatment, goals will be altered and adjusted to best meet your needs and other challenges may be identified. As you continue to progress we may decrease frequency of our meetings and/or you may decide that your treatment goals have been met!",
  },
];

export default function PsychotherapyPage() {
  return (
    <PageLayout>
      <section className="page-intro">
        <PageHeader label="Psychotherapy" title="Your mental health matters" />
        <p className="page-subtitle">Cultivating a path to healing</p>
        <div className="prose-copy flex flex-col gap-5">
          <p>
            Therapy supports individuals to become more introspective, manage
            emotions, build healthier support systems, and develop strategies
            to cope with life’s challenges. Dr. Varzeas provides clients with a
            compassionate, warm, accepting, and collaborative space throughout
            their healing process. It is her hope to equip clients with daily
            practices to enrich and improve their quality of life.
          </p>
          <p>
            Dr. Varzeas received specialized training to address the
            intersections of movement, food, and body with a particular
            interest in supporting those who identify as athletes. Using an
            integrative approach to address each client’s unique needs, Dr.
            Varzeas weaves together components of narrative therapy, cognitive
            behavioral therapy (CBT), dialectical behavioral therapy (DBT),
            motivational interviewing (MI), acceptance and commitment therapy
            (ACT), and Health at Every Size® (HAES) principles. She strongly
            believes in the importance of continually reflecting upon and
            challenging structural inequalities around social justice issues
            and how these issues shape an individual’s story.
          </p>
          <p>
            Have questions? Please refer to our{" "}
            <Link
              href="/psychotherapy-faqs"
              className="underline underline-offset-4"
            >
              Psychotherapy FAQs
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-title">Areas of clinical focus</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <li key={area}>
              <Card size="sm" className="h-full justify-center">
                <CardContent>{area}</CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-section">
        <h2 className="section-title">Steps of the psychotherapy process</h2>
        <div className="card-stack">
          {steps.map((step) => (
            <Card key={step.title}>
              <CardHeader>
                <CardTitle>{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="leading-7 text-muted-foreground">
                {step.description}
              </CardContent>
            </Card>
          ))}
        </div>
        <div>
          <Button nativeButton={false} render={<Link href="/contact" />}>
            Schedule a discovery call
          </Button>
        </div>
      </section>
    </PageLayout>
  );
}
