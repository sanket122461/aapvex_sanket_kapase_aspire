import { Metadata } from "next";
import SAPHRSuccessFactorsCourse from "./CoreFinanceAccounting";
import HRGeneralistCourse from "./CoreFinanceAccounting";
import CoreFinanceAccounting from "./CoreFinanceAccounting";

export const metadata: Metadata = {
  title: "Core Finance & Accounting Training Course | Practical Finance",

  description:
    "Learn Core Finance & Accounting with practical training. Industry-aligned course for freshers and professionals. Build finance career. Enquire now.",

  keywords: [
    "Core Finance & Accounting Training",
    "Core Finance Course",
    "Accounting Training Institute",
    "Finance and Accounting Course",
    "Accounting Course for Freshers",
    "Practical Accounting Training",
    "Finance Career Course",
    "Accounts Executive Course"
    
  ],

  openGraph: {
    title: "Core Finance & Accounting Training Course | Practical Finance",
    description:
      "Learn Core Finance & Accounting with practical training. Industry-aligned course for freshers and professionals. Build finance career. Enquire now.",
    type: "website",
  },
};

export default function Page() {
  return <CoreFinanceAccounting />;
}
