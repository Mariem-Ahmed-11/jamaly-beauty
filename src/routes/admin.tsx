import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { AdminStoreProvider } from "@/components/admin/AdminStore";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";

const adminSearchSchema = z.object({
  tab: z
    .enum([
      "dashboard",
      "orders",
      "products",
      "categories",
      "customers",
      "reviews",
      "inventory",
      "coupons",
      "marketing",
      "reports",
      "content",
      "settings",
    ])
    .catch("dashboard"),
});

export const Route = createFileRoute("/admin")({
  validateSearch: (search) => adminSearchSchema.parse(search),
  component: AdminComponent,
});

function AdminComponent() {
  const { tab } = Route.useSearch();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // only allow admin users into admin area
    if (!user) {
      navigate({ to: '/account', search: { tab: 'login' } });
    } else if (!user.isAdmin) {
      // authenticated but not admin -> send to homepage
      navigate({ to: '/' });
    }
  }, [user, navigate]);

  return (
    <AdminStoreProvider>
      <AdminLayout activeTab={tab} />
    </AdminStoreProvider>
  );
}
