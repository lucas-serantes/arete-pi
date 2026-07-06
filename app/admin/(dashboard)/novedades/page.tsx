import { AdminHeader } from "@/components/admin/admin-header"
import { AdminNovedadesManager } from "@/components/admin/admin-novedades-manager"

export default function AdminNovedadesPage() {
  return (
    <>
      <AdminHeader title="Novedades / Instagram" />
      <div className="flex-1 p-4 md:p-6">
        <AdminNovedadesManager />
      </div>
    </>
  )
}
