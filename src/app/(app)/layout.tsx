import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AppSidebar from "@/components/app/AppSidebar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <div
      className="flex min-h-screen bg-[#F9F9F9]"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <AppSidebar user={session.user} />
      <main className="flex-1 min-w-0 p-6 lg:p-8">{children}</main>
    </div>
  );
}
