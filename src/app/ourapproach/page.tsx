import type { Metadata } from "next";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Our Approach",
};

const values = [
  {
    title: "Collaboration",
    description:
      "Kelsey honors that clients know themselves best. She strives to collaborate with the clients she works with to ensure their unique physical, environmental, emotional, and psychological experiences are valued and respected. Additionally, Kelsey greatly values collaboration with client’s providers, family, friends, and athletic coaches and staff to create a care team that will support their mental health.",
  },
  {
    title: "Empowerment",
    description:
      "Kelsey works with clients to enable them to develop self-efficacy and make informed choices about their health and well-being.",
  },
  {
    title: "Diversity & Inclusion",
    description:
      "Kelsey recognizes the clients she works with come to EndureWell with experiences that have shaped who they are today. She honors and celebrates these experiences and identities, appreciating the impact of diversity. It is her hope to provide a space where clients will be encouraged to live by their individual values and authentic sense-of-self.",
  },
  {
    title: "Celebration of Progress",
    description:
      "Rather than focus solely on outcomes, Kelsey works with clients to help them celebrate progress. In doing so, she identifies and reinforces positive behaviors, builds confidence, and increases motivation.",
  },
  {
    title: "Sustainability",
    description:
      "Kelsey centers her work on promoting long-term wellness by equipping clients with the tools and resources for sustained health and success in all areas of their lives.",
  },
];

export default function OurApproachPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-6">
        <h1 className="text-4xl font-semibold tracking-tight">Our Guiding Values</h1>
        <div className="flex flex-col gap-4">
          {values.map((value) => (
            <Card key={value.title}>
              <CardHeader>
                <CardTitle>{value.title}</CardTitle>
              </CardHeader>
              <CardContent className="leading-7 text-muted-foreground">
                {value.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-3xl font-semibold tracking-tight">DEI Statement</h2>
        <p className="leading-8">
          EndureWell is committed to creating a space that fosters diversity,
          equity, and inclusion in our practice and beyond. Those with
          marginalized identities are at greater risk for mental illnesses and
          lack representation in endurance and mountain sports. We are devoted
          to creating a space that feels accepting of all. The fields of mental
          health and athletics primarily operate from white, normative,
          cis-gendered, able-bodied, and anti-fat bias lenses. EndureWell
          acknowledges that we will make mistakes, and we will stay open to
          criticism and feedback. We aim to continue learning through
          non-performative actions such as amplifying and illuminating
          underrepresented voices; ensuring and acknowledging intersectionality
          within the community and our clients; attending and participating in
          continuing education devoted to diversity, equity, and inclusion; and
          diversifying the fields of mental health and athletics. Please{" "}
          <Link href="/contact" className="underline underline-offset-4">
            contact us
          </Link>{" "}
          with any questions or concerns.
        </p>
      </section>
    </div>
  );
}