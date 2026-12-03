import { expect } from 'storybook/test'

import preview from '../../.storybook/preview'
import { AssigneeAvatar } from './assignee-avatar'

const meta = preview.meta({
  component: AssigneeAvatar,
})

/** El fondo es el verde con nombre del tema (`--success`). */
async function expectFondoVerde(avatar: HTMLElement) {
  const fondo = avatar.firstElementChild as HTMLElement
  await expect(getComputedStyle(fondo).backgroundColor).toMatch(
    /^oklch\(0\.527 0\.154 150/,
  )
}

/** El avatar es redondo y mide lo que un avatar, no lo que mida el nombre. */
async function expectCirculo(avatar: HTMLElement) {
  const { width, height } = avatar.getBoundingClientRect()
  const radio = parseFloat(getComputedStyle(avatar).borderTopLeftRadius)

  await expect(width).toBeGreaterThan(0)
  await expect(width).toBeLessThanOrEqual(48)
  await expect(height).toBeCloseTo(width, 0)
  await expect(radio).toBeGreaterThanOrEqual(width / 2)
}

export const ConNombre = meta.story({
  args: {
    assignee: { id: 1, fullName: 'Ada Lovelace', initials: 'AL' },
  },
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole('img', { name: 'Ada Lovelace' })

    await expect(canvas.getByText('AL')).toBeVisible()
    await expect(avatar).toHaveTextContent(/^AL$/)
    await expectCirculo(avatar)
    await expectFondoVerde(avatar)
  },
})

export const SinNombre = meta.story({
  args: {
    assignee: { id: 4821, fullName: null, initials: 'EX' },
  },
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole('img', { name: 'Sin nombre' })

    await expect(canvas.getByText('EX')).toBeVisible()
    await expect(avatar).toHaveTextContent(/^EX$/)
    await expect(canvas.queryByText(/@/)).not.toBeInTheDocument()
    await expect(canvas.queryByText(/4821/)).not.toBeInTheDocument()
    await expectCirculo(avatar)
    await expectFondoVerde(avatar)
  },
})

export const SinAsignar = meta.story({
  args: {
    assignee: null,
  },
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole('img', { name: 'Sin asignar' })

    await expect(canvas.getByText('?')).toBeVisible()
    await expect(avatar).toHaveTextContent(/^\?$/)
    await expectCirculo(avatar)
    await expectFondoVerde(avatar)
  },
})

export const NombreLargo = meta.story({
  args: {
    assignee: {
      id: 2,
      fullName:
        'Maximiliana Guadalupe de la Santísima Trinidad Fernández de Córdoba y Villaseñor',
      initials: 'MV',
    },
  },
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole('img', {
      name: 'Maximiliana Guadalupe de la Santísima Trinidad Fernández de Córdoba y Villaseñor',
    })

    await expect(canvas.getByText('MV')).toBeVisible()
    await expect(avatar).toHaveTextContent(/^MV$/)
    await expect(canvas.queryByText(/Maximiliana/)).not.toBeInTheDocument()
    await expectCirculo(avatar)
    await expectFondoVerde(avatar)
  },
})
