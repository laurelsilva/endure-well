import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Kelsey Varzeas, PhD, LMHC, CMPC",
};

const education = [
  {
    year: "2024",
    degree: "Postdoctoral Training",
    details: [
      "Pennington Biomedical Research Center, Baton Rouge, LA",
      "Research Focus: Female athlete resilience and mental health",
      "Clinical Focus: Treatment of eating disorders, body image dissatisfaction, and REDs in collegiate athletes",
    ],
  },
  {
    year: "2023",
    degree: "Ph.D. Educational Studies",
    details: [
      "The Ohio State University, Columbus, OH",
      "Research Focus: Eating disorders, body image, stress and coping, female collegiate athletes",
      "Dissertation: “Thinness is Far Too Glorified”: Stories of Stress, Coping, and Body Image as Told by Female Collegiate Endurance Athletes",
    ],
  },
  {
    year: "2017",
    degree: "Ed.M. Counseling Psychology",
    details: [
      "Boston University, Boston, MA",
      "Concentration: Sport and performance psychology",
      "Research focus: Eating disorders, feminist theory, and athletes with disabilities",
    ],
  },
  {
    year: "2015",
    degree: "B.S. Degree with Individual Concentration",
    details: [
      "University of Massachusetts at Amherst, Amherst, MA",
      "Concentration: Sport psychology",
    ],
  },
];

export default function MeetKelseyPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-6">
        <h1 className="text-4xl font-semibold tracking-tight">
          Kelsey A. Varzeas, PhD, LMHC, CMPC
        </h1>
        <div className="flex flex-col gap-4 leading-8">
          <p>
            Dr. Kelsey A. Varzeas <em>(she/her/hers)</em> brings a blend of
            personal and professional experience to her work as a mental health
            professional. She has considerable experience providing individual
            therapy specializing in eating disorders, body image, and related
            mental health concerns. Clients will find Dr. Varzeas to be a warm
            and compassionate therapist allowing clients to explore topics
            related to their unique social, cultural, emotional, and
            psychological stressors.
          </p>
          <p>
            Her academic experience includes positions at Pennington Biomedical
            Research Center, Dartmouth College, and most recently, Springfield
            College as an assistant professor, where she conducts research,
            provides mentorship/supervision, and teaches graduate-level courses.
          </p>
          <p>
            Outside of her professional, scholarly, and clinical lives, you will
            most certainly find Dr. Varzeas in the outdoors. As a nature lover,
            she experiences joy while skiing, trail running, gravel riding,
            hiking, and through other active pursuits. Dr. Varzeas honors the
            importance of rest and recovery through reading, laughing, and
            frequenting farmer’s markets.
          </p>
        </div>
        <div>
          <Button nativeButton={false} render={<Link href="/contact" />}>Schedule a discovery call</Button>
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-6">
        <h2 className="text-3xl font-semibold tracking-tight">
          Educational Background
        </h2>
        <div className="flex flex-col gap-4">
          {education.map((item) => (
            <Card key={item.year}>
              <CardHeader>
                <CardTitle>
                  {item.year} - {item.degree}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex list-disc flex-col gap-2 pl-5 leading-7 text-muted-foreground">
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}