'use client'

import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { fmtDuration } from '@/features/auth/utils/format'
import {
  auditAdminService,
  type SessionSummaryRow,
} from '../services/audit-admin.service'
import { AuditPagination } from './audit-pagination'

export function SessionSummary() {
  const [rows, setRows] = useState<SessionSummaryRow[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    auditAdminService
      .sessionSummary({ page, limit: pageSize })
      .then((res) => {
        if (cancelled) return
        setRows(res.data)
        setTotal(res.total)
        const pages = Math.max(1, Math.ceil(res.total / pageSize))
        if (page > pages) setPage(pages)
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [page, pageSize])

  if (error) {
    return (
      <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
        {error}
      </p>
    )
  }
  if (loading && rows.length === 0) {
    return (
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" /> Cargando resumen…
      </p>
    )
  }
  if (!loading && rows.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Sin sesiones registradas.
      </p>
    )
  }

  return (
    <div className="space-y-3">
      {loading && (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Actualizando resumen…
        </p>
      )}
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-xs">
          <thead className="bg-muted/50 text-left text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">Usuario</th>
              <th className="px-3 py-2 font-medium">Sesiones</th>
              <th className="px-3 py-2 font-medium">Activas</th>
              <th className="px-3 py-2 font-medium">Tiempo total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.userId} className="border-t border-border">
                <td className="px-3 py-2">
                  <span className="font-medium">
                    {r.userEmail ?? r.username ?? r.userId}
                  </span>
                </td>
                <td className="px-3 py-2">{r.totalSessions}</td>
                <td className="px-3 py-2">{r.activeSessions}</td>
                <td className="px-3 py-2 font-medium">
                  {fmtDuration(r.totalDurationMs)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AuditPagination
        page={page}
        pageSize={pageSize}
        total={total}
        itemLabel="usuario(s)"
        loading={loading}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(1)
        }}
      />
    </div>
  )
}
