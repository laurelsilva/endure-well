import type { Metadata } from "next";

import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Privacy Practices",
};

export default function PrivacyPracticesPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          notice of privacy practices.
        </h1>
        <p className="font-medium leading-7">
          THIS NOTICE DESCRIBES HOW YOUR MEDICAL INFORMATION MAY BE USED AND
          DISCLOSED AND HOW YOU CAN GET ACCESS TO THIS INFORMATION. PLEASE
          REVIEW IT CAREFULLY.
        </p>
        <div className="flex flex-col gap-1 leading-7">
          <p>Dr. Kelsey A. Varzeas, PhD, LMHC, CMPC</p>
          <p>Phone: (508) 556-4278</p>
          <p>
            Website:{" "}
            <a
              href="https://www.endure-well.com/"
              className="underline underline-offset-4"
            >
              https://www.endure-well.com/
            </a>
          </p>
          <p>Effective Date: May 22, 2025</p>
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">I. SUMMARY:</h2>
        <p className="leading-7">
          This is a summary of how we may use and disclose your protected health
          information and your rights and choices when it comes to your
          information. We will explain these in more detail on the following
          pages.
        </p>
        <p className="leading-7">
          *Please keep in mind that this information contains both protection
          under the Health Insurance Portability and Accountability Act (HIPPA)
          and Massachusetts State law (including but not limited to 262 CMR
          8.00, G.L. c. 112 §§ 163-172 and c. 13, § 88-90) which may give
          individuals <strong>greater</strong> protection.
        </p>

        <h3 className="text-xl font-semibold">Your Rights</h3>
        <p className="font-medium">You have the right to:</p>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7">
          <li>Get a copy of your paper or electronic protected health information.</li>
          <li>Correct your protected health information.</li>
          <li>Ask us to limit the information we share, in some cases.</li>
          <li>Get a list of those with whom we’ve shared your information.</li>
          <li>Request confidential communication.</li>
          <li>Get a copy of this privacy notice.</li>
          <li>Choose someone to act for you.</li>
          <li>File a complaint if you believe we have violated your privacy rights.</li>
        </ul>

        <h3 className="text-xl font-semibold">Your Choices:</h3>
        <p className="font-medium">
          You have some choices about how we use and share information as we:
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7">
          <li>Communicate with you.</li>
          <li>Tell family and friends about your condition.</li>
          <li>Provide disaster relief</li>
          <li>Provide mental health care</li>
          <li>Market our services</li>
        </ul>

        <h3 className="text-xl font-semibold">Our uses and Disclosures:</h3>
        <p className="font-medium">
          We may use and disclose your information as we:
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7">
          <li>Treat you.</li>
          <li>Bill for services.</li>
          <li>Run our organization.</li>
          <li>Do research.</li>
          <li>Comply with the law.</li>
          <li>Respond to organ and tissue donation requests.</li>
          <li>Work with a medical examiner or funeral director.</li>
          <li>
            Address workers’ compensation, law enforcement, and other
            government requests.
          </li>
          <li>Respond to lawsuits and legal actions.</li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">II. PURPOSE:</h2>
        <p className="leading-7">
          I respect your privacy. I am also legally required to maintain the
          privacy of your protected health information (PHI) under the Health
          Insurance Portability and Accountability Act (HIPAA) and other
          federal and state laws. I follow state privacy laws, including when
          they are stricter or more protective of your PHI than federal law.
        </p>
        <p className="leading-7">
          As part of my commitment and legal compliance, I am providing you with
          this Notice of Privacy Practices (Notice). This Notice describes:
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7">
          <li>
            My legal duties and privacy practices regarding your PHI, including
            my duty to notify you following a data breach of your unsecured
            PHI.
          </li>
          <li>My permitted uses and disclosures of your PHI.</li>
          <li>Your rights regarding your PHI.</li>
        </ul>

        <h3 className="text-xl font-semibold">Contact:</h3>
        <p className="leading-7">
          If you have any questions about this Notice, please contact Dr. Kelsey
          A. Varzeas via phone ((508) 556-4278) or email ({""}
          <a
            href="mailto:kelsey@endure-well.com"
            className="underline underline-offset-4"
          >
            kelsey@endure-well.com
          </a>
          ).
        </p>

        <h3 className="text-xl font-semibold">PHI Defined:</h3>
        <p className="leading-7">Your PHI is health information about you:</p>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7">
          <li>Which someone may use to identify you; and</li>
          <li>Which we keep or transmit in electronic, oral, or written form.</li>
        </ul>
        <p className="leading-7">It includes information such as your:</p>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7">
          <li>Name;</li>
          <li>Contact information;</li>
          <li>Past, present, or future physical or mental health or medical conditions;</li>
          <li>Payment for health care products or services; or</li>
          <li>Prescriptions.</li>
        </ul>

        <h3 className="text-xl font-semibold">Scope:</h3>
        <p className="leading-7">
          I create a record of the care and health services you receive, to
          provide your care, and to comply with certain legal requirements. This
          Notice applies to all the PHI that I generate and that I receive or
          maintain. I follow the duties and privacy practices that this Notice
          describes and any changes once they take effect.
        </p>

        <h3 className="text-xl font-semibold">Changes to this Notice:</h3>
        <p className="leading-7">
          I can change the terms of this Notice, and the changes will apply to
          all information I have about you. The new notice will be available on
          request, in our office, and on our website.
        </p>

        <h3 className="text-xl font-semibold">Data Breach Notification</h3>
        <p className="leading-7">
          I will promptly notify you if a data breach occurs that may have
          compromised the privacy or security of your PHI. I will notify you
          within the legally required time frame, no later than 60 days after a
          breach is discovered. Most of the time, I will notify you in writing,
          by first-class mail, or I may email you if you have provided me with
          your current email address and you have previously agreed to receive
          notices electronically. In limited circumstances when I have
          insufficient or out-of date contact information, I may provide notice
          in a legally acceptable alternative form.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          III. YOUR RIGHTS:
        </h2>
        <p className="leading-7">
          When it comes to your health information, you have certain rights.
          This section explains your rights and some of my responsibilities to
          help you. You have the right to:
        </p>

        <ol className="flex list-decimal flex-col gap-6 pl-5 leading-7">
          <li>
            <p>
              Get a copy of your PHI. You can ask to see or obtain an electronic
              or paper copy of the PHI that I maintain about you (right to
              request access).
            </p>
            <p className="mt-3">
              Clarifications about your access rights under Massachusetts law
              (262 CMR 8.02):
            </p>
            <p className="mt-3">
              During your course of treatment, treatment records will be
              maintained for a minimum period of seven (7) years from the date
              of our last professional contact. The following provisions inform
              you of the manner in which you or your authorized representative
              may inspect treatment records in accordance with Massachusetts
              State law. In the event that the client is a minor, I will
              maintain treatment records for at least one year after the client
              has reached the age of majority as defined by statute (18 years
              old), but in no event shall the record be retained for less than
              seven years.
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
              <li>
                Upon written request and within a reasonable period of time, I
                will provide you or your authorized representative a copy of
                your requested treatment records.
              </li>
              <li>
                I may only decline to permit you or your authorized
                representative to inspect or obtain a copy of your treatment
                records if I, in the reasonable exercise of my professional
                judgement, believe that allowing you or your authorized
                representative to inspect or copy your records would adversely
                affect your physical or mental well-being. In this case, I will
                provide you with a treatment summary in lieu of the full
                treatment record. If after receiving the treatment summary you
                still wish to request a copy of your full treatment record, I
                will provide a full copy to an attorney designated by you.
              </li>
              <li>
                I am prohibited from requesting payment of any balance due for
                prior therapy services rendered to you as a precondition for
                making the treatment records available.
              </li>
              <li>
                I may, however, charge a reasonable fee for the copying of
                treatment records and postage, where applicable.
              </li>
              <li>
                I will comply with all applicable regulations and laws in the
                creation, maintenance, storage, transfer and disposal of client
                records and in the event of withdrawal from practice or my
                death.
              </li>
            </ul>
          </li>
          <li>
            <p>
              Ask me to correct your medical record. You may ask me to correct
              or amend PHI that I maintain about you that you think is
              incorrect or inaccurate. For these requests:
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
              <li>
                you must submit requests in writing or electronically, specify
                the inaccurate or incorrect PHI, and provide a reason that
                supports your request
              </li>
              <li>
                I will generally decide to grant or deny your request within 60
                days. If I cannot act within 60 days, I will give you a reason
                for the delay in writing and include when you can expect me to
                complete my decision, which will be no longer than an additional
                30 days. I will only ask for an extension once in response to a
                request.
              </li>
              <li>
                I may deny your request for an amendment if you ask us to amend
                PHI that is not part of our record, that I did not create, that
                is not part of a designated record set, or that is accurate and
                complete.
              </li>
            </ul>
          </li>
          <li>
            <p>
              Ask us to limit what we use or share. You have the right to ask us
              to limit what I use or share about your PHI (right to request
              restrictions). You can contact me and request that I not use or
              share certain PHI for treatment, payment, or operations or with
              certain persons involved in your care. I may require that you
              submit this request in writing. For these requests:
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
              <li>I am not required to agree;</li>
              <li>I may say “no” if it would affect your care; but</li>
              <li>
                I will agree not to disclose information to a health plan for
                purposes of payment or health care operations if the requested
                restriction concerns a health care item or service for which
                you or another person, other than the health plan, paid in full
                out-of-pocket, unless it is otherwise required by law.
              </li>
            </ul>
          </li>
          <li>
            <p>
              Get a list of those with whom we’ve shared your PHI. You have the
              right to request an accounting of certain PHI disclosures that I
              have made. For these requests:
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
              <li>
                I will respond no later than 60 days after receiving the
                request. I may ask for an additional 30 days during this 60-day
                period, but if I do, I will only do it once, provide a written
                statement of why, and indicate the date by which I intend to
                send the response.
              </li>
              <li>
                I will include all the disclosures except for those about
                treatment, payment, and health care operations, and certain
                other disclosures, such as any you asked me to make; and
              </li>
              <li>
                I will provide one accounting a year for free, but will charge a
                reasonable, cost-based fee if you ask for another one within 12
                months. I will notify you about the costs in advance and you may
                choose to withdraw or modify your request at that time.
              </li>
            </ul>
          </li>
          <li>
            <p>
              Choose someone to act for you. If you have given someone medical
              power of attorney or if someone is your legal guardian, that
              person can exercise your rights and make choices about your PHI.
              I will confirm the person has this authority and can act for you
              before I take any action.
            </p>
          </li>
          <li>
            <p>
              Request confidential communications. You have the right to
              request that I communicate with you about health matters in a
              certain way or at a certain location. For example, you can ask
              that I only contact you at work or at a specific address. For
              these requests:
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
              <li>I will not ask for the reason;</li>
              <li>you must specify how or where you wish to be contacted; and</li>
              <li>I will accommodate reasonable requests.</li>
            </ul>
          </li>
          <li>
            <p>
              Make a Complaint: You have the right to complain if you feel I
              have violated your rights. I will not retaliate against you for
              filing a complaint. You may either file a complaint:
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
              <li>
                directly with us by contacting phone (508) 556-4278) or email
                ({" "}
                <a
                  href="mailto:kelsey@endure-well.com"
                  className="underline underline-offset-4"
                >
                  kelsey@endure-well.com
                </a>
                ). <strong>All complaints must be submitted in writing</strong>;
                or
              </li>
              <li>
                with the Office for Civil Rights at the US Department of Health
                and Human Services. Send a letter to U.S. Department of Health
                and Human Services 200 Independence Avenue, S.W. Room 509F HHH
                Bldg. Washington, D.C. 20201; or visit{" "}
                <a
                  href="http://www.hhs.gov/ocr/privacy/hipaa/complaints/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  www.hhs.gov/ocr/privacy/hipaa/complaints/
                </a>
                .
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          IV. YOUR CHOICES:
        </h2>
        <p className="leading-7">
          For certain health information, you can tell me your choices about
          what I share. If you have a clear preference for how I share your
          information in the situations described below, please contact me and
          I will make reasonable efforts to follow your instructions.
        </p>
        <p className="leading-7">
          In these cases, you have both the right and choice to tell me whether
          to:
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7">
          <li>
            Share information, such as your PHI, general condition, or location,
            with your family, close friends, or others involved in your care.
          </li>
          <li>
            Share information in a disaster relief situation, such as to a
            relief organization to assist with locating or notifying your
            family, close friends, or others involved in your care.
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          V. USES AND DISCLOSURES:
        </h2>
        <p className="leading-7">
          The law permits or requires me to use or disclose your PHI for various
          reasons, which I explain in this Notice. I have included some
          examples, but have not listed every permissible use or disclosure.
          When using or disclosing PHI or requesting your PHI from another
          source, I will make reasonable efforts to limit my use, disclosure, or
          request about your PHI to the minimum we need to accomplish our
          intended purpose. PHI that the law permits or requires us to disclose
          may be further shared by recipients and is no longer protected by law
          or the safeguards and restrictions in place when it is in our
          possession.
        </p>
        <p className="leading-7">
          <strong>
            In non-emergency situations, no PHI will be disclosed without
            direct prior permission being given by you except in limited
            circumstances, as outlined in section VI. If permission is given,
            this will be documented and included in your file. Permission can
            later be revoked at any time. If I receive a release asking for your
            PHI from another party I will first verify this with you and ask
            for your permission to release your PHI. If you do not give
            permission, I will not release your PHI.
          </strong>
        </p>
        <p className="leading-7">
          Additionally, in the following cases, I will not share your
          information <strong>unless</strong> you give me your written
          permission:
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7">
          <li>Most sharing of “psychotherapy notes” as defined by 45 CFR § 164.501;</li>
          <li>For marketing purposes;</li>
          <li>Selling or otherwise receiving compensation for disclosing your PHI;</li>
          <li>Certain research activities; and</li>
          <li>Other uses and disclosures not described in this Notice.</li>
        </ul>

        <h3 className="text-xl font-semibold">
          Uses and Disclosures for Treatment, Payment, or Health Care
          Operations
        </h3>
        <p className="leading-7">
          <strong>Treatment:</strong> I may use or disclose your PHI and share
          it with other professionals who are treating you, including doctors,
          nurses, technicians, medical students, or hospital personnel involved
          in your care. For example, I might disclose information about your
          overall health condition to physicians who are treating you for a
          specific injury or condition.
        </p>
        <p className="leading-7">
          <strong>Billing and payment:</strong> I may use and disclose your PHI
          to bill and get payment from health plans or others. For example, I
          share your PHI with your health insurance plan so it will pay for the
          services you receive.
        </p>
        <p className="leading-7">
          <strong>Running our organization</strong>. I may use and disclose your
          PHI to run my practice, improve your care, and contact you when
          necessary. For example, I may use your PHI to manage the services and
          treatment you receive or to monitor the quality of my health care
          services.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          VI. OTHER USES AND DISCLOSURES:
        </h2>
        <p className="leading-7">
          Under HIPAA and Massachusetts state law, the following are
          circumstances in which I <strong>may</strong> legally waive
          confidentiality, <strong>without</strong> your consent.
        </p>
        <ul className="flex list-disc flex-col gap-3 pl-5 leading-7">
          <li>
            If I become a defendant in a civil, criminal, or disciplinary case
            related to my services to you, confidentiality may be waived — but
            only to the extent necessary for that specific legal proceeding.
          </li>
          <li>
            Where you are a defendant in a criminal proceeding and the use of
            the privilege would violate your rights to present testimony and
            witnesses on your behalf.
          </li>
          <li>Cases of potential harm to yourself or significant or deadly harm to others.</li>
          <li>
            Responding to certain legal actions including but not limited to:
            determining that you need hospitalization for mental illness or
            pose an imminent danger to yourself or others; in the initiation of
            kinship placement searches under G.L. c. 119 § 23(7)(c); or to give
            testimony under G.L. c. 119 § 24 regarding emergency orders
            transferring custody and investigation of “abandoned children”.
          </li>
        </ul>
        <p className="leading-7">
          The following are circumstances in which I am <strong>required</strong>{" "}
          to waive confidentiality, <strong>without</strong> your consent,{" "}
          <strong>as mandated by Massachusetts state law</strong>:
        </p>
        <ul className="flex list-disc flex-col gap-3 pl-5 leading-7">
          <li>
            Mandated Reporting: As a Licensed Mental Health Counselor (Allied
            Mental Health and Licensed Human Services Professional) I am a
            mandated reporter. Massachusetts law requires mandated reporters to
            immediately make an oral report to the Department of Children and
            Families (DCF) when, in their professional capacity, they have
            reasonable cause to believe that a child under the age of 18 years
            is suffering from abuse and/or neglect.
          </li>
          <li>
            Duty to Warn: I am required to take reasonable precautions to warn
            or in any other way protect potential victims if you communicate to
            me, or I am aware of an explicit threat to kill or inflict serious
            bodily injury upon a reasonably identified victim or victims and you
            have the apparent intent and ability to carry out the threat.
          </li>
        </ul>
      </section>
    </div>
  );
}