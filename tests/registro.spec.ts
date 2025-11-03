import { test, expect } from '@playwright/test';

test('TC1-Verificación de elementos visuales en la página de registro', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await expect(page.locator('input[name="firstName"]')).toBeVisible();
  await expect(page.locator('input[name="lastName"]')).toBeVisible();
  await expect(page.locator('input[name="email"]')).toBeVisible();
  await expect(page.locator('input[name="password"]')).toBeVisible();
  await expect(page.getByTestId('boton-registrarse')).toBeVisible();
});

test('TC2-Verificar que el botón de registro esta inhabilitado por defecto', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await expect(page.getByTestId('boton-registrarse')).toBeDisabled();
});

test('TC3-Verificar que el botón de registro se habilita al completar los campos obligatorios', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Juan');
  await page.locator('input[name="lastName"]').fill('Perez');
  await page.locator('input[name="email"]').fill('juanp@email.com');
  await page.locator('input[name="password"]').fill('12345678');
  await expect(page.getByTestId('boton-registrarse')).toBeEnabled();
});

test('TC4-Verificar redireccionamiento a página de inicio de sesión al hacer clic ', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.getByTestId('boton-login-header-signup').click();
  await expect(page).toHaveURL('http://localhost:3000/login');
  await page.waitForTimeout(5000);
});

test('TC5-Verificar registro exitoso con datos validos', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Juan');
  await page.locator('input[name="lastName"]').fill('Perez');
  await page.locator('input[name="email"]').fill('juanp' + Date.now().toString() + '@email.com');  //se parte el mail para poner la fecha de ahora y asi evitamos tener correos repetidos
  await page.locator('input[name="password"]').fill('12345678');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro exitoso!')).toBeVisible();
});

test('TC6-Verificar que no se puedan repetir usarios con el mismo email', async ({ page }) => {
  const email = 'juanperez' + Date.now().toString() + '@email.com';
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Juan');
  await page.locator('input[name="lastName"]').fill('Perez');
  await page.locator('input[name="email"]').fill(email);  //se parte el mail para poner la fecha de ahora y asi evitamos tener correos repetidos
  await page.locator('input[name="password"]').fill('12345678');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro exitoso!')).toBeVisible();
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Juan');
  await page.locator('input[name="lastName"]').fill('Perez');
  await page.locator('input[name="email"]').fill(email);  //se parte el mail para poner la fecha de ahora y asi evitamos tener correos repetidos
  await page.locator('input[name="password"]').fill('12345678');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Email already in use')).toBeVisible();
  await expect(page.getByText('Email already in use')).not.toBeVisible();
});