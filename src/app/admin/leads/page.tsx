"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Lead = {
  id: number;
  name: string;
  email: string;
  mobile: string;
  profile: string;
  created_at: string; // assuming your DB has a created_at column
};

const LeadsPage = () => {
  const router = useRouter();
  const [auth, setAuth] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Admin Auth Check
  useEffect(() => {
    const token = localStorage.getItem("admin-auth");
    if (!token) {
      router.push("/admin/login");
    } else {
      setAuth(true);
    }
  }, [router]);

  // ✅ Fetch Leads from API
  useEffect(() => {
    if (!auth) return;

    const fetchLeads = async () => {
      try {
        const res = await fetch("/api/get-leads"); // we will create this API next
        const data = await res.json();
        setLeads(data.leads);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, [auth]);

  if (!auth) return null;

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">All Leads</h1>

      {loading ? (
        <p>Loading...</p>
      ) : leads.length === 0 ? (
        <p>No leads found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow-lg rounded-lg border-collapse">
            <thead>
              <tr className="bg-primary text-white">
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Mobile</th>
                <th className="px-4 py-2">Profile</th>
                <th className="px-4 py-2">Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="text-center border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{lead.id}</td>
                  <td className="px-4 py-2">{lead.name}</td>
                  <td className="px-4 py-2">{lead.email}</td>
                  <td className="px-4 py-2">{lead.mobile}</td>
                  <td className="px-4 py-2">{lead.profile}</td>
                  <td className="px-4 py-2">{new Date(lead.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LeadsPage;
