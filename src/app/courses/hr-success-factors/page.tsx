import { Metadata } from "next";
import SAPHRSuccessFactorsCourse from "./SAPHRSuccessFactorsCourse";

export const metadata: Metadata = {
  title: "SAP HR SuccessFactors Training Course | Practical SAP HR",

  description:
    "Learn SAP HR SuccessFactors with practical training. Industry-aligned course for freshers and professionals. Build SAP HR career. Enquire now.",

  keywords: [
    "SAP HR SuccessFactors Training",
    "SAP HR SuccessFactors Course",
    "SAP HR Training Institute",
    "SAP HR Course for Freshers",
    "SAP SuccessFactors Certification Training",
    "SAP HCM Training",
    "SAP HR Functional Course",
    "SAP HR Career Course",
  ],

  openGraph: {
    title: "SAP HR SuccessFactors Training Course | Practical SAP HR",
    description:
      "Learn SAP HR SuccessFactors with practical training. Industry-aligned course for freshers and professionals. Build SAP HR career.",
    type: "website",
  },
};

export default function Page() {
  return <SAPHRSuccessFactorsCourse />;
}
