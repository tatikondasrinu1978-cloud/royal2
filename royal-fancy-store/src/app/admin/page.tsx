import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/server/auth";
import { AdminDashboard } from "./ui";

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  return <AdminDashboard />;
}
