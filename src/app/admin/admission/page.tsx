"use client";

import { useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import DataTable, { TableColumn } from "react-data-table-component";
import AdminSidebar from "@/components/AdminSidebar";


type Admission = {
    add_id: any;
    id: number;
    created_at: string;
    name: string;
    email: string;
    mobile: string;
    subject: string;
    faculty: string;
    photo: string;
};

export default function AdmissionPage() {
    const router = useRouter();
    const [auth, setAuth] = useState(false);
    const [data, setData] = useState<Admission[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    /* ================= AUTH ================= */
    useEffect(() => {
        const token = localStorage.getItem("admin-auth");
        if (!token) router.push("/admin/login");
        else setAuth(true);
    }, [router]);

    /* ================= FETCH DATA ================= */
    useEffect(() => {
        if (!auth) return;

        fetch("/api/admission", { cache: "no-store" })
            .then(res => res.json())
            .then(res => {
                if (res.status) setData(res.data);
            })
            .finally(() => setLoading(false));
    }, [auth]);

    useEffect(() => {
        if (!auth) return;

        // TEMP STATIC DATA (replace with API later)
        setTimeout(() => {
            setData([
                {
                    add_id: 333,
                    id: 333,
                    created_at: "2025-11-12",
                    name: "Ashwini Kumar",
                    email: "ashwani2541998@gmail.com",
                    mobile: "8299431839",
                    subject: "SAP S4/HANA PP",
                    faculty: "Lokesh",
                    photo: "https://randomuser.me/api/portraits/men/32.jpg",
                },
                {
                    add_id: 331,
                    id: 331,
                    created_at: "2025-11-12",
                    name: "Pranav Jayant Kulkarni",
                    email: "Pranavjk0050@gmail.com",
                    mobile: "8446178512",
                    subject: "SAP HANA Administrator",
                    faculty: "Akshay K",
                    photo: "https://randomuser.me/api/portraits/men/45.jpg",
                },
                {
                    add_id: 329,
                    id: 329,
                    created_at: "2025-11-10",
                    name: "Priti Chaudhari",
                    email: "priti2030in@gmail.com",
                    mobile: "4917624087155",
                    subject: "SAP S4/HANA MM",
                    faculty: "Akash",
                    photo: "https://randomuser.me/api/portraits/women/68.jpg",
                },

            ]);
            setLoading(false);
        }, 600);
    }, [auth]);

    /* ================= FILTER ================= */
    const filteredData = data.filter(d =>
        `${d.name} ${d.email} ${d.mobile}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    /* ================= TABLE COLUMNS ================= */
    const columns: TableColumn<Admission>[] = [
        { name: "ID", selector: row => row.id, width: "70px" },
        { name: "Date", selector: row => row.created_at, width: "120px" },
        { name: "Name", selector: row => row.name, grow: 2 },
        { name: "Email ID", selector: row => row.email, grow: 2 },
        { name: "Mobile No", selector: row => row.mobile, width: "140px" },
        { name: "Subject", selector: row => row.subject, grow: 2 },
        { name: "Faculty", selector: row => row.faculty, width: "120px" },
        {
            name: "Photo",
            cell: row => (
                <img
                    src={row.photo}
                    className="w-10 h-10 rounded-full object-cover"
                />
            ),
            width: "90px",
        },
        {
            name: "Action",
            cell: row => (
                <button
                    onClick={() => window.open(`/admin/admission/print/${row.add_id}`, "_blank")}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                >
                    Print
                </button>
            ),
        }

    ];

    /* ================= TABLE STYLE ================= */
    const customStyles = {
        headCells: {
            style: {
                backgroundColor: "#F3F4F6",
                fontWeight: 600,
                fontSize: "14px",
            },
        },
        cells: {
            style: {
                fontSize: "14px",
            },
        },
    };

    if (!auth) return null;

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* ================= SIDEBAR ================= */}
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />

                <main className="flex-1 p-6">
                    {/* admission content */}
                </main>
            </div>


            {/* ================= MAIN ================= */}
            <main className="flex-1 py-40">

                {/* Top Controls */}
                <div className="flex flex-wrap gap-4 justify-between mb-4">
                    <button
                        onClick={() => router.push("/admin/admission/new")}
                        className="bg-indigo-600 text-white px-5 py-2 rounded"
                    >
                        New Admission
                    </button>


                    <div className="flex flex-wrap gap-2 items-center">
                        <select className="border px-3 py-2 rounded">
                            <option>10</option>
                            <option>25</option>
                            <option>50</option>
                        </select>

                        <input type="date" className="border px-3 py-2 rounded" />
                        <span>TO</span>
                        <input type="date" className="border px-3 py-2 rounded" />

                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border px-3 py-2 rounded w-56"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded shadow-sm overflow-x-auto">
                    <DataTable
                        columns={columns}
                        data={filteredData}
                        progressPending={loading}
                        pagination
                        persistTableHead
                        highlightOnHover
                        responsive
                        customStyles={customStyles}
                    />
                </div>

            </main>
        </div>
    );
}
