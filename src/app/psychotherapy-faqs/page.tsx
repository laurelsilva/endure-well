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
  title: "Psychotherapy FAQs",
};

export default function PsychotherapyFaqsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-6">
        <h1 className="text-4xl font-semibold tracking-tight">
          Psychotherapy FAQs
        </h1>
        <Accordion>
          <AccordionItem value="item-1">
            <AccordionTrigger>
              Can you work with clients from any state?
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-2 leading-7">
              <p>
                Unfortunately, not! I am licensed to practice clinical mental
                health counseling in the state of Massachusetts, Florida,
                Idaho, Maine, South Carolina, and Vermont.
              </p>
              <p>
                (South Carolina reference -{" "}
                <a
                  href="https://llr.sc.gov/TeleHealth/Counselor.html"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  https://llr.sc.gov/TeleHealth/Counselor.html
                </a>{" "}
                #3054)
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
              Do you see clients in person?
            </AccordionTrigger>
            <AccordionContent className="leading-7">
              At this time, I do not see clients in person. While virtual care
              may not be right for everyone, research demonstrates that it can
              offer similar clinical effectiveness.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>
              Do you accept insurance?
            </AccordionTrigger>
            <AccordionContent className="leading-7">
              I am an out of network (OON) provider; however, most of our
              clients do use their insurance. Once payment is provided for the
              service, a superbill is created with all the necessary
              information for you to submit to your insurance company for
              reimbursement. Your insurance company then mails you a check based
              on your individual coverage limits. I recommend contacting your
              insurance company before starting to find out their OON
              reimbursement policy.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>
              What should I ask my insurance company regarding out of network
              (OON) benefits?
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-3 leading-7">
              <p>
                Speaking with your insurance company regarding out-of-network
                (OON) benefits can be both challenging and confusing. Here are
                some questions to help guide the conversation:
              </p>
              <ul className="flex list-disc flex-col gap-2 pl-5">
                <li>Does my policy have Out Of Network Mental Health benefits?</li>
                <li>What is the deductible for OON and has it been met?</li>
                <li>Is there a limit on the amount of sessions my plan will cover?</li>
                <li>Are virtual sessions covered by my plan?</li>
                <li>Do you require pre-approval for sessions?</li>
                <li>How do I submit superbill receipts?</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger>
              What is your fee for service?
            </AccordionTrigger>
            <AccordionContent className="leading-7">
              I typically meet with clients weekly with the ability to increase
              or decrease frequency as needed. Because I do not take insurance,
              I work with clients to determine a fee. I am committed to
              discussing money in a transparent and direct way with all my
              clients as an investment in their growth and well-being.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-6">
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