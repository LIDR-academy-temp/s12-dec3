import { PlusIcon } from 'lucide-react'
import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Button } from './button'

const meta = preview.meta({
  component: Button,
  args: { children: 'Guardar tarea', onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

// Los tamaños de icono no llevan texto: el nombre accesible va en aria-label.
const soloIcono = { children: <PlusIcon />, 'aria-label': 'Añadir tarea' }

export const DefaultDefault = meta.story({
  args: { variant: 'default', size: 'default' },
})

export const DefaultXs = meta.story({
  args: { variant: 'default', size: 'xs' },
})

export const DefaultSm = meta.story({
  args: { variant: 'default', size: 'sm' },
})

export const DefaultLg = meta.story({
  args: { variant: 'default', size: 'lg' },
})

export const DefaultIcon = meta.story({
  args: { ...soloIcono, variant: 'default', size: 'icon' },
})

export const DefaultIconXs = meta.story({
  args: { ...soloIcono, variant: 'default', size: 'icon-xs' },
})

export const DefaultIconSm = meta.story({
  args: { ...soloIcono, variant: 'default', size: 'icon-sm' },
})

export const DefaultIconLg = meta.story({
  args: { ...soloIcono, variant: 'default', size: 'icon-lg' },
})

export const DestructiveDefault = meta.story({
  args: { variant: 'destructive', size: 'default' },
})

export const DestructiveXs = meta.story({
  args: { variant: 'destructive', size: 'xs' },
})

export const DestructiveSm = meta.story({
  args: { variant: 'destructive', size: 'sm' },
})

export const DestructiveLg = meta.story({
  args: { variant: 'destructive', size: 'lg' },
})

export const DestructiveIcon = meta.story({
  args: { ...soloIcono, variant: 'destructive', size: 'icon' },
})

export const DestructiveIconXs = meta.story({
  args: { ...soloIcono, variant: 'destructive', size: 'icon-xs' },
})

export const DestructiveIconSm = meta.story({
  args: { ...soloIcono, variant: 'destructive', size: 'icon-sm' },
})

export const DestructiveIconLg = meta.story({
  args: { ...soloIcono, variant: 'destructive', size: 'icon-lg' },
})

export const OutlineDefault = meta.story({
  args: { variant: 'outline', size: 'default' },
})

export const OutlineXs = meta.story({
  args: { variant: 'outline', size: 'xs' },
})

export const OutlineSm = meta.story({
  args: { variant: 'outline', size: 'sm' },
})

export const OutlineLg = meta.story({
  args: { variant: 'outline', size: 'lg' },
})

export const OutlineIcon = meta.story({
  args: { ...soloIcono, variant: 'outline', size: 'icon' },
})

export const OutlineIconXs = meta.story({
  args: { ...soloIcono, variant: 'outline', size: 'icon-xs' },
})

export const OutlineIconSm = meta.story({
  args: { ...soloIcono, variant: 'outline', size: 'icon-sm' },
})

export const OutlineIconLg = meta.story({
  args: { ...soloIcono, variant: 'outline', size: 'icon-lg' },
})

export const SecondaryDefault = meta.story({
  args: { variant: 'secondary', size: 'default' },
})

export const SecondaryXs = meta.story({
  args: { variant: 'secondary', size: 'xs' },
})

export const SecondarySm = meta.story({
  args: { variant: 'secondary', size: 'sm' },
})

export const SecondaryLg = meta.story({
  args: { variant: 'secondary', size: 'lg' },
})

export const SecondaryIcon = meta.story({
  args: { ...soloIcono, variant: 'secondary', size: 'icon' },
})

export const SecondaryIconXs = meta.story({
  args: { ...soloIcono, variant: 'secondary', size: 'icon-xs' },
})

export const SecondaryIconSm = meta.story({
  args: { ...soloIcono, variant: 'secondary', size: 'icon-sm' },
})

export const SecondaryIconLg = meta.story({
  args: { ...soloIcono, variant: 'secondary', size: 'icon-lg' },
})

export const GhostDefault = meta.story({
  args: { variant: 'ghost', size: 'default' },
})

export const GhostXs = meta.story({
  args: { variant: 'ghost', size: 'xs' },
})

export const GhostSm = meta.story({
  args: { variant: 'ghost', size: 'sm' },
})

export const GhostLg = meta.story({
  args: { variant: 'ghost', size: 'lg' },
})

export const GhostIcon = meta.story({
  args: { ...soloIcono, variant: 'ghost', size: 'icon' },
})

export const GhostIconXs = meta.story({
  args: { ...soloIcono, variant: 'ghost', size: 'icon-xs' },
})

export const GhostIconSm = meta.story({
  args: { ...soloIcono, variant: 'ghost', size: 'icon-sm' },
})

export const GhostIconLg = meta.story({
  args: { ...soloIcono, variant: 'ghost', size: 'icon-lg' },
})

export const LinkDefault = meta.story({
  args: { variant: 'link', size: 'default' },
})

export const LinkXs = meta.story({
  args: { variant: 'link', size: 'xs' },
})

export const LinkSm = meta.story({
  args: { variant: 'link', size: 'sm' },
})

export const LinkLg = meta.story({
  args: { variant: 'link', size: 'lg' },
})

export const LinkIcon = meta.story({
  args: { ...soloIcono, variant: 'link', size: 'icon' },
})

export const LinkIconXs = meta.story({
  args: { ...soloIcono, variant: 'link', size: 'icon-xs' },
})

export const LinkIconSm = meta.story({
  args: { ...soloIcono, variant: 'link', size: 'icon-sm' },
})

export const LinkIconLg = meta.story({
  args: { ...soloIcono, variant: 'link', size: 'icon-lg' },
})
