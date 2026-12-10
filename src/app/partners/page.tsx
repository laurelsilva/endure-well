import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Partners",
};

const partners = [
  {
    name: "Wild Strides Coaching Collective",
    description:
      "Wild Strides is a woman-owned coaching collective focused on supporting athletes by integrating fitness with work-life harmony.",
    link: "https://wildstridespaper.com/pages/about-the-wild-strides-coaching-collective",
    linkLabel: "Learn more about Wild Strides",
  },
  {
    name: "AthleatMD",
    description:
      "AthleatMD is a woman-owned, fully virtual, multi-state medical and nutrition practice led by nationally-recognized experts. AthleatMD was designed for athletes across all sports and skill levels who need additional support with sports nutrition, disordered eating & eating disorders, and/or relative energy deficiency in sport (REDs).",
    link: "https://www.athleatmd.com/",
    linkLabel: "Learn more about AthleatMD",
  },
  {
    name: "My Health Matters Fitness",
    description:
      "My Health Matters Fitness is a queer woman-owned fitness studio in Hadley, MA. Our trainers and instructors are Health At Every Size (HAES) aligned, weight-neutral, size-inclusive, and trauma-sensitive to provide you with a brave space to create a sustainable movement routine that feels good for you.",
    link: "https://www.mhmfitwell.com/",
    linkLabel: "Learn more about My Health Matters Fitness",
  },
  {
    name: "Peak to Peak Nutrition",
    description:
      "Peak to Peak Nutrition, owned by Alyssa Leib, MS, RD, is a nutrition practice supporting mountain athletes (trail runners, rock climbers, mountaineers, skiers, etc.) of all levels to help them dial in their nutrition for performance and life. Alyssa believes that mental health is just as important as physical health and supports every athlete she works with in building and nurturing a positive relationship with food and with their bodies.",
    link: "https://www.peaktopeaknutrition.com/",
    linkLabel: "Learn more about Peak to Peak Nutrition",
  },
  {
    name: "Forward Spine and Sport",
    description:
      "Forward Spine and Sport is a Boston-based physical rehabilitation center specializing in spine pain and sports-related pain and injuries.  The team at Forward Spine and Sport are Eating Disorder and HAES informed providers dedicated to creating a truly patient centered and safe environment.  Forget about standardized care plans or cookie-cutter approaches; every patient receives a unique and tailored plan to fit their needs and goals.",
    link: "https://www.forwardspineandsport.com/",
    linkLabel: "Learn more about Forward Spine & Sport",
  },
];

export default function PartnersPage() {
  return (
    <PageLayout>
      <section className="page-intro">
        <PageHeader label="Partners" title="Our support system" />
        <p className="page-subtitle">Good people, doing good things</p>
        <p className="prose-copy">
          EndureWell values the community dedicated to supporting whole client
          well-being. We are delighted to partner with the following
          organizations to ensure our clients are getting their needs met.
        </p>
        <p className="prose-copy">
          If you are interested in partnering with EndureWell, please feel free
          to reach out via our{" "}
          <Link href="/contact" className="underline underline-offset-4">
            contact page
          </Link>
          !
        </p>
      </section>

      <section className="page-section">
        {partners.map((partner) => (
          <Card key={partner.name}>
            <CardHeader>
              <CardTitle as="h2">{partner.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-start gap-4">
              <CardDescription className="text-base leading-7">
                {partner.description}
              </CardDescription>
              <Button
                nativeButton={false}
                variant="outline"
                render={
                  <a
                    href={partner.link}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                {partner.linkLabel}
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>
    </PageLayout>
  );
}
