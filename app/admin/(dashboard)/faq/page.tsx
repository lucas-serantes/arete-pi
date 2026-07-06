import { AdminHeader } from "@/components/admin/admin-header"
import { AdminFAQManager } from "@/components/admin/admin-faq-manager"

export default function AdminFAQPage() {
  return (
    <>
      <AdminHeader title="Preguntas Frecuentes" />
      <div className="flex-1 p-4 md:p-6">
        <AdminFAQManager />
      </div>
    </>
  )
}
