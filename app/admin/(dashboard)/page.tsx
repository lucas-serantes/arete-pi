import { FileText, Eye, EyeOff, Star } from "lucide-react"
import { AdminHeader } from "@/components/admin/admin-header"
import { StatsCard } from "@/components/admin/stats-card"
import { getArticleStats } from "@/lib/actions/articles"

export default async function AdminDashboardPage() {
  const { data: stats } = await getArticleStats()

  return (
    <>
      <AdminHeader title="Dashboard" />
      <div className="flex-1 space-y-6 p-4 md:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Articulos"
            value={stats?.total ?? 0}
            icon={FileText}
          />
          <StatsCard
            title="Publicados"
            value={stats?.published ?? 0}
            icon={Eye}
          />
          <StatsCard
            title="Borradores"
            value={stats?.draft ?? 0}
            icon={EyeOff}
          />
          <StatsCard
            title="Destacados"
            value={stats?.featured ?? 0}
            icon={Star}
          />
        </div>
      </div>
    </>
  )
}
