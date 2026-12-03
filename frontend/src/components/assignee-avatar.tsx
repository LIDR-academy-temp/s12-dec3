import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import type { TaskAssignee } from '@/lib/types'

type AssigneeAvatarProps = {
  assignee: TaskAssignee | null
}

/**
 * El responsable de una tarea en un círculo: se ven sus iniciales y se anuncia
 * su nombre completo. Sin responsable, el avatar lo dice.
 */
export function AssigneeAvatar({ assignee }: AssigneeAvatarProps) {
  const label = assignee ? (assignee.fullName ?? 'Sin nombre') : 'Sin asignar'

  return (
    <Avatar role="img" aria-label={label}>
      <AvatarFallback className="bg-success text-success-foreground text-xs font-medium">
        {assignee ? assignee.initials : '?'}
      </AvatarFallback>
    </Avatar>
  )
}
