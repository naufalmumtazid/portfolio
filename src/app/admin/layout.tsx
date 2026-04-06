import AdminClient from "./client";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminClient>{children}</AdminClient>;
}
