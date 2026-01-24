import AapvexNewAdmissionForm from "@/components/AapvexNewAdmissionForm";
import AdminSidebar from "@/components/AdminSidebar";

export default function NewAdmissionPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <AapvexNewAdmissionForm />
      </main>
    </div>
  );
}
