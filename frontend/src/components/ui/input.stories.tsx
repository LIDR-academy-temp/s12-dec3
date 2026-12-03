import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Input } from './input'

const meta = preview.meta({
  component: Input,
  args: {
    type: 'email',
    'aria-label': 'Correo',
    placeholder: 'nombre@example.com',
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const campo = canvas.getByRole('textbox', { name: 'Correo' })
    await userEvent.type(campo, 'ana@example.com')
    await expect(campo).toHaveValue('ana@example.com')
  },
})

export const EscribirYBorrar = meta.story({
  play: async ({ canvas, userEvent }) => {
    const campo = canvas.getByPlaceholderText('nombre@example.com')
    await userEvent.type(campo, 'ana@example.com')
    await expect(campo).toHaveValue('ana@example.com')
    await userEvent.clear(campo)
    await expect(campo).toHaveValue('')
  },
})

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: 'ana@example.com' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Correo' })).toBeDisabled()
  },
})

export const Invalid = meta.story({
  args: { 'aria-invalid': true, defaultValue: 'ana@' },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Correo' }),
    ).toHaveAttribute('aria-invalid', 'true')
  },
})
