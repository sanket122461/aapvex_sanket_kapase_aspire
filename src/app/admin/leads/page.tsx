"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DataTable, { TableColumn } from "react-data-table-component";
import AdminSidebar from "@/components/AdminSidebar";

type Lead = {
  picked_by: ReactNode;
  id: number;
  name: string;
  email: string;
  mobile: string;
  profile: string;
  created_at: string;
  followup_count: number;
  is_viewed: number; // 0 or 1
  viewed_by?: string;
};

export default function LeadsPage() {
  const router = useRouter();
  const [auth, setAuth] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("admin-auth");
    if (!token) router.push("/admin/login");
    else setAuth(true);
  }, [router]);

  useEffect(() => {
    if (!auth) return;

    fetch("/api/get-leads", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setLeads(data.leads || []))
      .finally(() => setLoading(false));
  }, [auth]);

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this lead?")) return;

    const res = await fetch(`/api/delete-lead?id=${id}`, { method: "DELETE" });
    const data = await res.json();

    if (res.ok && data.status) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
    }
  };
  // Add this above your component or inside LeadsPage
  const customStyles = {
    headCells: {
      style: {
        backgroundColor: "#1E40AF", // blue background
        color: "white",             // white text
        fontWeight: "bold",
        fontSize: "14px",
        textTransform: "uppercase",
        tableBorder: " 1px solid black",
      },
    },
    cells: {
      style: {
        fontSize: "14px",
      },
    },
  };


  const filteredLeads = leads.filter((l) =>
    `${l.name} ${l.email} ${l.mobile}`.toLowerCase().includes(search.toLowerCase())
  );

  const columns: TableColumn<Lead>[] = [
    { name: "ID", selector: row => row.id, sortable: true, width: "80px", grow: 0 },
    { name: "Name", selector: row => row.name, sortable: true, width: "150px", grow: 1 },
    { name: "Email", selector: row => row.email, width: "200px", grow: 2 },
    { name: "Mobile", selector: row => row.mobile, width: "140px", grow: 1 },
    { name: "Profile", selector: row => row.profile, width: "140px", grow: 1 },
    { name: "Follow-Ups", selector: row => row.followup_count, sortable: true, width: "120px", grow: 0 },
    {
      name: "Status",
      cell: row => {
        const isPicked = row.is_viewed === 1;
        const currentUser = localStorage.getItem("admin-name") || "Admin";

        return isPicked ? (
          <div className="text-xs px-3 py-1 rounded bg-yellow-100 text-yellow-700 border border-yellow-300 whitespace-nowrap">
            Picked by {row.picked_by}
          </div>
        ) : (
          <select
            defaultValue="new"
            onChange={async () => {
              const res = await fetch("/api/pick-lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: row.id, user: currentUser }),
              });

              const data = await res.json();
              if (data.locked) return;

              setLeads(prev =>
                prev.map(l =>
                  l.id === row.id ? { ...l, is_viewed: 1, picked_by: currentUser } : l
                )
              );
            }}
            className="text-xs px-2 py-1 rounded bg-green-100 text-green-700 border border-green-300"
          >
            <option value="new">New</option>
            <option value="picked">Picked</option>
          </select>
        );
      },
      sortable: true,
      width: "150px",
      grow: 1,
    },
    {
      name: "Actions",
      cell: row => (
        <div className="flex flex-col sm:flex-row sm:gap-2 gap-1 min-w-[200px]">
          <button
            onClick={() => router.push(`/admin/leads/edit/${row.id}`)}
            className="bg-blue-500 text-white px-4 py-2 rounded text-sm text-center"
          >
            Edit
          </button>
          <button
            onClick={() => router.push(`/admin/leads/followups/${row.id}`)}
            className="bg-green-600 text-white px-4 py-2 rounded text-sm text-center"
          >
            Follow-Ups
          </button>
          <button
            onClick={() => handleDelete(row.id)}
            className="bg-red-500 text-white px-4 py-2 rounded text-sm text-center"
          >
            Delete
          </button>
        </div>
      ),
      sortable: false,
      width: "250px",
      grow: 1,
    },
  ];


  if (!auth) return null;

return (
  <div className="flex min-h-screen bg-gray-100">

    {/* Sidebar */}
    <AdminSidebar />

    {/* Main Content */}
    <div className="flex-1 p-4 md:py-40 overflow-x-hidden">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
        <h1 className="text-3xl font-bold">All Leads</h1>

        <div className="flex gap-2">
          <button
            onClick={() => router.push("/admin/leads/add")}
            className="bg-primary text-white px-5 py-2 rounded whitespace-nowrap"
          >
            + Add Lead
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("admin-auth");
              localStorage.removeItem("admin-name");
              router.push("/admin/login");
            }}
            className="bg-red-600 text-white px-5 py-2 rounded whitespace-nowrap"
          >
            Logout
          </button>
        </div>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search name, email, mobile..."
        className="border px-4 py-2 rounded mb-4 w-full md:w-1/3"
      />

      <div className="bg-white rounded shadow-sm overflow-x-auto">
        <DataTable
          columns={columns}
          data={filteredLeads}
          progressPending={loading}
          pagination
          highlightOnHover
          persistTableHead
          defaultSortFieldId={1}
          defaultSortAsc={false}
          responsive
          customStyles={customStyles}
        />
      </div>

    </div>
  </div>
);
}