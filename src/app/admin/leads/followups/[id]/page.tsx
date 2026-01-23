"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function FollowUpsPage() {
  const { id } = useParams();
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const [followups, setFollowups] = useState<any[]>([]);

  const loadFollowups = async () => {
    const res = await fetch(`/api/followups/list?lead_id=${id}`);
    const data = await res.json();
    setFollowups(data.followups || []);
  };

  useEffect(() => {
    loadFollowups();
  }, []);

//   mark the page
const markPicked = async (leadId: number) => {
  await fetch("/api/pick-lead", {
    method: "POST",
    body: JSON.stringify({ id: leadId }),
  });

  loadFollowups();
};


  const addFollowup = async () => {
    if (!note) return alert("Enter follow-up note");

    await fetch("/api/followups/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lead_id: id,
        note,
        next_followup_date: date,
      }),
    });

    setNote("");
    setDate("");
    loadFollowups();
  };


  return (
    <div className="p-40">
      <h1 className="text-2xl font-bold mb-4">Follow Ups</h1>

      {/* ADD FOLLOW UP */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <textarea
          placeholder="Follow-up note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full border p-2 mb-2"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 mb-2"
        />
        <br />
        <button
          onClick={addFollowup}
          className="bg-primary text-white px-4 py-2 rounded"
        >
          Add Follow Up
        </button>
      </div>

      {/* LIST */}
      {followups.map((f) => (
        <div key={f.id} className="border p-3 mb-2 rounded">
          <p>{f.note}</p>
          <small className="text-gray-500">
            Next: {f.next_followup_date || "N/A"} | {new Date(f.created_at).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}
