import { randomUUID } from 'node:crypto'
import { expect, test } from '@playwright/test'

test('una persona sin cuenta se registra, crea una tarea y la ve en el listado', async ({
  page,
}) => {
  // Único en cada ejecución: la base de desarrollo conserva los registros previos.
  const id = randomUUID()
  const email = `e2e-${id}@example.com`
  const titulo = `Preparar la demo ${id}`
  const password = 'clave-de-prueba-123'

  await page.goto('/register')
  await page.getByLabel('Nombre completo').fill('Persona de Prueba')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Contraseña', { exact: true }).fill(password)
  await page.getByLabel('Repite la contraseña').fill(password)
  await page.getByRole('button', { name: 'Crear cuenta' }).click()

  await expect(
    page.getByRole('heading', { name: 'Tareas del equipo' }),
  ).toBeVisible()

  await page.getByPlaceholder('¿Qué hay que hacer?').fill(titulo)
  await page.getByRole('button', { name: 'Crear tarea' }).click()

  await expect(
    page.getByRole('listitem').getByRole('link', { name: titulo }),
  ).toBeVisible()
})
