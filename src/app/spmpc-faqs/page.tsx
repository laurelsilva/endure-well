import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Sport Psychology & Mental Performance Coaching FAQs",
};

export default function SpmpcFaqsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-6">
        <h1 className="text-4xl font-semibold tracking-tight">
          Sport psychology &amp; mental performance coaching FAQs
        </h1>
        <Accordion>
          <AccordionItem value="item-1">
            <AccordionTrigger>
              Can you work with athletes from any state?
            </AccordionTrigger>
            <AccordionContent className="leading-7">
              Yes! The Association of Applied Sport Psychology offers a
              national certification, Certified Mental Performance Consultant
              (CMPC), that allows practitioners the opportunity to work with
              individuals across the country.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
              Do work with athletes in person?
            </AccordionTrigger>
            <AccordionContent className="leading-7">
              EndureWell is based out of central Massachusetts. We provide 1:1
              sport psychology and mental performance coaching to individuals
              and groups via telehealth platform to meet with athletes all over
              the country. We do provide in-person workshops, team support, and
              race/crew support locally. Please{" "}
              <a
                href="https://calendly.com/kelsey-endure-well/30min"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                book a 15-minute consultation
              </a>{" "}
              with Kelsey to learn more.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>
              Do you accept insurance?
            </AccordionTrigger>
            <AccordionContent className="leading-7">
              Sport psychology and mental performance coaching is not clinical
              in nature, and therefore, we do not accept insurance or provide
              superbills that you can submit to insurance for reimbursement. If
              you are looking for a helping professional of this nature, we
              recommend looking at our psychotherapy services, using the search
              tools through your insurance provider, or searching on{" "}
              <a
                href="https://www.psychologytoday.com/us"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Psychology Today
              </a>
              .
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>
              What are your fees for service?
            </AccordionTrigger>
            <AccordionContent className="leading-7">
              I typically meet with clients weekly with the ability to increase
              or decrease frequency as needed. Because I do not take insurance,
              I work with clients to determine a fee. I am committed to
              discussing money in a transparent and direct way with all my
              clients as an investment in their growth and well-being. All
              clients are required to begin sport psychology &amp; mental
              performance coaching with a 50-minute intake session.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger>
              Do you offer a sliding scale or discounted pricing?
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-3 leading-7">
              <p>Yes - thank you for asking!</p>
              <p>
                I offer a limited number of sliding scale (reduced fee) spots.
                If you would like to discuss eligibility for sliding scale and
                current availability of a spot, feel free{" "}
                <Link href="/contact" className="underline underline-offset-4">
                  contact me
                </Link>
                .
              </p>
              <p>
                Rates are agreed upon before the initial intake session and can
                be further discussed during the first session. Please make a
                note of your interest in sliding scale when setting up your
                appointment.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
      <div>
        <Button nativeButton={false} render={<Link href="/contact" />}>
          Ready to get started? Click here to schedule a discovery call!
        </Button>
      </div>
    </div>
  );
}