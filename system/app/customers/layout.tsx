import DashboardLayout from "@/components/layout/DashboardLayout";

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
