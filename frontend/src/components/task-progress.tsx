import { Progress } from '@/components/ui/progress'

const percentFormat = new Intl.NumberFormat('es-ES', { style: 'percent' })

/** 0 % y 100 % se reservan para «ninguna» y «todas»: el redondeo no llega ahí. */
function donePercent(done: number, total: number) {
  if (done === 0) return 0
  if (done === total) return 100
  return Math.min(99, Math.max(1, Math.round((done / total) * 100)))
}

/** Cuánto del trabajo de todo el equipo está hecho, sea cual sea el filtro. */
export function TaskProgress({ done, total }: { done: number; total: number }) {
  const percent = donePercent(done, total)
  const count = `${done} de ${total} ${done === 1 ? 'hecha' : 'hechas'}`
  const label = percentFormat.format(percent / 100)

  return (
    <div className="bg-background mb-3 grid gap-2 rounded-lg border p-4">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="text-muted-foreground">{count}</span>
        <span className="font-medium tabular-nums">{label}</span>
      </div>
      {/* El `Progress` del catálogo no pasa `value` a Radix: el valor accesible se da aquí. */}
      {/* Verde literal a propósito, pedido solo para esta barra: no hay token. */}
      <Progress
        className="[&>[data-slot=progress-indicator]]:bg-green-600"
        value={percent}
        aria-label="Tareas hechas del equipo"
        aria-valuenow={percent}
        aria-valuetext={`${count}, ${label}`}
      />
    </div>
  )
}
