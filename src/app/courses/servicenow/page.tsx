import { Metadata } from "next";
import SAPHRSuccessFactorsCourse from "./ServiceNow";

export const metadata: Metadata = {
  title: "ServiceNow Training Course | Practical ServiceNow Skills",

  description:
    "Learn ServiceNow with practical training. Industry-aligned course for freshers and professionals to build IT service careers. Enquire now.",

  keywords: [
    "ServiceNow Training",
    "ServiceNow Course",
    "ServiceNow Training Institute",
    "ServiceNow Course for Freshers",
    "ServiceNow Developer Training",
    "ITSM Training",
    "ServiceNow Certification Course",
    "ServiceNow Career Course",
  ],

  openGraph: {
    title: "ServiceNow Training Course | Practical ServiceNow Skills",
    description:
      "Learn ServiceNow with practical training. Industry-aligned course for freshers and professionals to build IT service careers. Enquire now.",
    type: "website",
  },
};

export default function Page() {
  return <SAPHRSuccessFactorsCourse />;
}
