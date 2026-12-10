import type { Metadata } from "next";

import { PageHeader, PageLayout } from "@/components/page-layout";
export const metadata: Metadata = {
  title: "No Surprises Act",
};

export default function NoSurpriseActPage() {
  return (
    <PageLayout>
      <section className="page-intro">
        <PageHeader label="Practice information" title="No Surprises Act" />
        <div className="prose-copy flex flex-col gap-5">
          <p>
            Effective January 1, 2022, a law went into effect called the “No
            Surprises Act.” The law established new federal protections against
            surprise medical bills. Surprise medical bills arise when insured
            consumers inadvertently receive care from out-of-network hospitals,
            doctors, or other providers they did not choose. Under the “No
            Surprises Act,” you have the right to receive a “Good Faith
            Estimate” if you are not seeking to file a claim with your insurance
            plan.
          </p>
          <p>
            You have the right to receive a “Good Faith Estimate” explaining how
            much your health care will cost. Under the law, health care providers
            need to give patients who don’t have certain types of health care
            coverage or who are not using certain types of health care coverage
            an estimate of their bill for health care items and services before
            those items or services are provided. The Good Faith Estimate does
            not include any unknown or unexpected costs that may arise during
            treatment. You have the right to receive a Good Faith Estimate for
            the total expected cost of any health care items or services upon
            request or when scheduling such items or services. If you schedule a
            health care item or service at least 3 business days in advance, make
            sure your health care provider or facility gives you a Good Faith
            Estimate in writing within 1 business day after scheduling. If you
            schedule a health care item or service at least 10 business days in
            advance, make sure your health care provider or facility gives you a
            Good Faith Estimate in writing within 3 business days after
            scheduling. You can also ask any health care provider or facility for
            a Good Faith Estimate before you schedule an item or service. If you
            do, make sure the health care provider or facility gives you a Good
            Faith Estimate in writing within 3 business days after you ask. If
            you receive a bill that is at least $400 more for any provider or
            facility than your Good Faith Estimate from that provider or
            facility, you can dispute the bill.
          </p>
          <p>
            For questions or more information about your right to a Good Faith
            Estimate, visit{" "}
            <a
              href="http://www.cms.gov/nosurprises/consumers"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              www.cms.gov/nosurprises/consumers
            </a>
            , email{" "}
            <a
              href="mailto:FederalPPDRQuestions@cms.hhs.gov"
              className="underline underline-offset-4"
            >
              FederalPPDRQuestions@cms.hhs.gov
            </a>
            , or call 1-800-985-3059.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
