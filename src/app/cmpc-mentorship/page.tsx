import type { Metadata } from "next";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "CMPC Mentorship",
};

const faqs = [
  {
    question:
      "Is Kelsey Varzeas, PhD, LMHC, CMPC an approved mentor through the Association of Applied Sport Psychology (AASP)?",
    answer:
      "Yes! Kelsey is an approved mentor through the Association of Applied Sport Psychology. You can read more here about approved mentors - https://appliedsportpsych.org/certification/mentor-directory/",
  },
  {
    question: "What does a typical mentorship session look like?",
    answer:
      "Mentorship sessions are individualized depending on the mentee’s needs and circumstances. Prior to the mentorship session, it is expected that the mentee provides a list of topics they’re interested in discussing along with any materials the mentor should review to help prepare for the session. Mentorship sessions typically last 30-60 minutes.",
  },
  {
    question: "What is your fee for CMPC mentorship?",
    answer:
      "Individual mentorship costs between $75-100 depending on the mentee’s financial considerations.",
  },
];

export default function CmpcMentorshipPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">CMPC Mentorship</h1>
        <div className="flex flex-col gap-4 leading-8">
          <p>
            Kelsey takes great pleasure mentoring and supporting CMPC hopefuls.
            The purpose of this working relationship is to enhance the
            professional education and development of the mentee in the
            discipline of applied sport psychology.
          </p>
          <p>
            The educational content of the mentorship shall include such topics
            as psychological research and theory related to applied sport
            psychology, assessment methods, intervention techniques, planning,
            executing, and evaluating interventions, development and marketing
            of a practice, the business of sport psychology, ethical issues,
            case reviews, and other relevant topics agreed upon by both parties.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-3xl font-semibold tracking-tight">FAQs</h2>
        <Accordion>
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent className="leading-7">
                {faq.question.startsWith("Is Kelsey") ? (
                  <>
                    Yes! Kelsey is an approved mentor through the Association of
                    Applied Sport Psychology. You can read more here about
                    approved mentors -{" "}
                    <a
                      href="https://appliedsportpsych.org/certification/mentor-directory/"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4"
                    >
                      https://appliedsportpsych.org/certification/mentor-directory/
                    </a>
                  </>
                ) : (
                  faq.answer
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}