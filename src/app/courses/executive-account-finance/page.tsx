import { Metadata } from "next";
import SAPHRSuccessFactorsCourse from "./ExecutiveAccountFinance";
import ExecutiveAccoutFinance from "./ExecutiveAccountFinance";

export const metadata: Metadata = {
  title: "Executive Account & Finance Training Course | Practical Finance",

  description:
    "Learn Executive Account & Finance with practical training. Industry-aligned course for freshers and professionals. Build a finance career. Enquire now.",

  keywords: [
    "Executive Account & Finance Training",
    "Executive Accounting Course",
    "Accounts and Finance Training",
    "Finance Course for Freshers",
    "Accounting Executive Course",
    "Practical Accounting Training",
    "Corporate Finance Course",
    "Accounts Executive Training",
  ],

  openGraph: {
    title: "Executive Account & Finance Training Course | Practical Finance",
    description:
      "Learn Executive Account & Finance with practical training. Industry-aligned course for freshers and professionals. Build a finance career. Enquire now.",
    type: "website",
  },
};

export default function Page() {
  return <ExecutiveAccoutFinance />;
}
