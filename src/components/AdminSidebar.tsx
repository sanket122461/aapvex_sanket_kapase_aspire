"use client";

import { usePathname, useRouter } from "next/navigation";

const menu = [
  { label: "Dashboard", path: "/admin/dashboard" },
  { label: "Leads", path: "/admin/leads" },
  { label: "Follow-ups", path: "/admin/followups" },
  { label: "Admission", path: "/admin/admission" },
  { label: "Link - Admission", path: "/admin/link-admission" },
  { label: "Receipt Details", path: "/admin/receipts" },
  { label: "Reports", path: "/admin/reports" },
  { label: "Request Message", path: "/admin/messages" },
];

export default function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r min-h-screen px-4 py-40">
      <ul className="space-y-2 text-sm">
        {menu.map(item => (
          <li
            key={item.path}
            onClick={() => router.push(item.path)}
            className={`px-4 py-2 rounded cursor-pointer transition
              ${pathname === item.path
                ? "bg-indigo-600 text-white"
                : "hover:bg-gray-100"}
            `}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </aside>
  );
}
