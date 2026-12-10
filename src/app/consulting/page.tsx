import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Consulting",
};

const services = [
  {
    title: "Program development & evaluation",
    description:
      "Program development and evaluation are crucial processes in creating and assessing functionality of organizations. Dr. Varzeas supports organizations to create needs assessments, design program structure and curriculum, bring the program to existence, and assess the effectiveness of intended outcomes.",
  },
  {
    title: "Qualitative research & application",
    description:
      "Dr. Varzeas received specialized training in qualitative research methods during her doctoral education. Her work seeks to explore and interpret the meanings individuals or groups assign to their experiences, beliefs, and interactions.",
    extra:
      "Research Interests - eating disorders in athletic populations; experiences of women athletes; experiences of endurance and mountain athletes; social and cultural experiences of body image in athletic cultures; weight stigma in athletic cultures",
  },
  {
    title: "Speaking engagements & media",
    description:
      "Dr. Varzeas welcomes the opportunity to present, share insights, and engage in discussions with various organizations on topics related to mental health in athletic populations and cultures.",
  },
];

const organizations = [
  { name: "The Center for the female Athlete", detail: "Dayton Children’s Hospital" },
  { name: "Hoka" },
  { name: "Lift Run Perform" },
  { name: "US Paralympic Rowing" },
  {
    name: "Student Athlete Support Services Office",
    detail: "The Ohio State University Athletics",
  },
  { name: "Dartmouth Peak Performance", detail: "Dartmouth College Athletics" },
  { name: "Amherst College LEADS", detail: "Amherst College Athletics" },
  {
    name: "Bloom Family Leadership Initiative",
    detail: "Boston University Athletics",
  },
  { name: "WithAll" },
  { name: "Wildwood Running" },
  { name: "Strong Runner Chicks" },
  { name: "Lane 9 Project" },
];

export default function ConsultingPage() {
  return (
    <PageLayout>
      <section className="page-intro">
        <PageHeader label="Services" title="Consulting" />
        <p className="prose-copy">
          Dr. Varzeas centers her consulting work on personalized and
          evidence-based mental health support for groups, organizations, and
          institutions with a particular emphasis on athletic cultures, eating
          disorders/REDs, and women athletes. Her aim is to aid organizations in
          developing and implementing effective mental health strategies. By
          providing guidance, Dr. Varzeas collaborates with organizations to
          create supportive environments that prioritize mental well-being,
          reduce stigma, and promote mental health awareness.
        </p>
      </section>

      <section className="page-section">
        {services.map((service) => (
          <Card key={service.title}>
            <CardHeader>
              <CardTitle as="h2">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 leading-7 text-muted-foreground">
              <p>{service.description}</p>
              {service.extra ? <p>{service.extra}</p> : null}
            </CardContent>
          </Card>
        ))}
      </section>

      <div>
        <Button nativeButton={false} render={<Link href="/contact" />}>
          Schedule a discovery call
        </Button>
      </div>

      <section className="page-section">
        <h2 className="section-title">Organizations Kelsey has supported</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {organizations.map((organization) => (
            <Card key={organization.name}>
              <CardHeader>
                <CardTitle>{organization.name}</CardTitle>
              </CardHeader>
              {organization.detail ? (
                <CardContent className="text-muted-foreground">
                  {organization.detail}
                </CardContent>
              ) : null}
            </Card>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
