import { AdminHeader } from "@/components/admin/admin-header"
import { AdminEquipoManager } from "@/components/admin/admin-equipo-manager"
import { createClient } from "@/lib/supabase/server"
import type { TeamMember } from "@/lib/supabase/types"

export default async function AdminEquipoPage() {
  const supabase = await createClient()
  const { data } = await supabase
    .from("team_members")
    .select("*")
    .order("sort_order", { ascending: true })

  return (
    <>
      <AdminHeader title="Equipo" />
      <div className="flex-1 p-4 md:p-6">
        <AdminEquipoManager initialMembers={(data as TeamMember[]) ?? []} />
      </div>
    </>
  )
}
