import { Metadata } from "next";
import SAPHRSuccessFactorsCourse from "./DataAnalytics";
import PowerBi from "./DataAnalytics";

export const metadata: Metadata = {
  title: "Data Analytics Training Course | Practical Industry-Focused Program",

  description:
    "Learn Data Analytics through practical, industry-aligned training. Suitable for freshers and working professionals. Enquire today.",

  keywords: [
    "Data Analytics Training",
    "Data Analytics Course",
    "Data Analyst Training",
    "Data Analytics Course for Freshers",
    "Business Analytics Training",
    "Analytics Training Institute",
    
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
