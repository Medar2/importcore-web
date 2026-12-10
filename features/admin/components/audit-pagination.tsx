'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

const DEFAULT_PAGE_SIZES = [10, 20, 50]

interface AuditPaginationProps {
  page: number
  pageSize: number
  total: number
  itemLabel: string
  pageSizes?: number[]
  loading?: boolean
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

export function AuditPagination({
  page,
  pageSize,
  total,
  itemLabel,
  pageSizes = DEFAULT_PAGE_SIZES,
  loading = false,
  onPageChange,
  onPageSizeChange,
}: AuditPaginationProps) {
  if (total <= 0) return null

  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-muted-foreground">
        {total} {itemLabel} · página {page} de {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          disabled={loading}
          className="rounded-lg border border-input bg-background px-2 py-1.5 text-xs outline-none disabled:opacity-40"
          aria-label={`${itemLabel} por página`}
        >
          {pageSizes.map((size) => (
            <option key={size} value={size}>
              {size} / página
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1 || loading}
          className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium disabled:opacity-40"
        >
          <ChevronLeft className="size-3.5" /> Anterior
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages || loading}
          className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium disabled:opacity-40"
        >
          Siguiente <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
