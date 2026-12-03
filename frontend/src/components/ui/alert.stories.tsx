import { CircleAlertIcon, InfoIcon } from 'lucide-react'

import preview from '../../../.storybook/preview'
import { Alert, AlertDescription, AlertTitle } from './alert'

const meta = preview.meta({
  component: Alert,
  subcomponents: { AlertTitle, AlertDescription },
})

export const Default = meta.story({
  args: {
    variant: 'default',
    children: (
      <>
        <InfoIcon />
        <AlertTitle>Cambios guardados</AlertTitle>
        <AlertDescription>La tarea se ha actualizado.</AlertDescription>
      </>
    ),
  },
})

export const Destructive = meta.story({
  args: {
    variant: 'destructive',
    children: (
      <>
        <CircleAlertIcon />
        <AlertTitle>No se pudo guardar</AlertTitle>
        <AlertDescription>
          Revisa la conexión y vuelve a intentarlo.
        </AlertDescription>
      </>
    ),
  },
})

export const TextoLargo = meta.story({
  args: {
    variant: 'default',
    children: (
      <>
        <InfoIcon />
        <AlertTitle>
          La sincronización de las tareas del equipo ha terminado con varias
          incidencias que conviene revisar antes de cerrar la semana
        </AlertTitle>
        <AlertDescription>
          Algunas tareas se modificaron a la vez desde dos sitios distintos y se
          ha conservado la última versión guardada. Revisa el listado completo,
          comprueba los estados y las fechas de vencimiento, y avisa a quien las
          tenga asignadas si algo no coincide con lo que esperaba encontrar.
        </AlertDescription>
      </>
    ),
  },
})
