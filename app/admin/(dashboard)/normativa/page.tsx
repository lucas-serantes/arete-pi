import { AdminHeader } from "@/components/admin/admin-header"
import { AdminNormativaManager } from "@/components/admin/admin-normativa-manager"

export default function AdminNormativaPage() {
  return (
    <>
      <AdminHeader title="Normativa" />
      <div className="flex-1 p-4 md:p-6">
        <AdminNormativaManager />
      </div>
    </>
  )
}
