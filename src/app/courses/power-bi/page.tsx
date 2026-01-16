import { Metadata } from "next";
import SAPHRSuccessFactorsCourse from "./PowerBi";
import PowerBi from "./PowerBi";

export const metadata: Metadata = {
  title: "Power BI Training Course | Practical Data Analytics",

  description:
    "Learn Power BI with practical training. Industry-aligned course for freshers and professionals to build data analytics careers. Enquire now.",

  keywords: [
    "Power BI Course",
    "Power BI Training Institute",
    "Power BI Course for Freshers",
    "Data Analytics with Power BI",
    "Business Intelligence Training",
    "Power BI Certification Course",
    "Power BI Career Course",
    
  ],

  openGraph: {
    title: "Power BI Training Course | Practical Data Analytics",
    description:
      "Learn Power BI with practical training. Industry-aligned course for freshers and professionals to build data analytics careers. Enquire now.",
    type: "website",
  },
};

export default function Page() {
  return <PowerBi />;
}
