import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import TestData from '../data/testData.json';

let registerPage: RegisterPage; //declaracion de variable global para la pagina de registro

test.beforeEach(async ({ page }) => {      //hook que se ejecuta antes de cada test
  registerPage = new RegisterPage(page);
  await registerPage.visitarPaginaRegistro();
});

test('TC1-Verificación de elementos visuales en la página de registro', async ({ page }) => {
  await expect(registerPage.firstNameInput).toBeVisible();
  await expect(registerPage.lastNameInput).toBeVisible();
  await expect(registerPage.emailInput).toBeVisible();
  await expect(registerPage.passwordInput).toBeVisible();
  await expect(registerPage.registerButton).toBeVisible();
});

test('TC2-Verificar que el botón de registro esta inhabilitado por defecto', async ({ page }) => {
  await expect(registerPage.registerButton).toBeDisabled();
});

test('TC3-Verificar que el botón de registro se habilita al completar los campos obligatorios', async ({ page }) => {
  const email = (TestData.usuarioValido.email).split('@')[0] + Date.now().toString() + '@' + (TestData.usuarioValido.email).split('@')[1];
  TestData.usuarioValido.email = email;
  await registerPage.completarFormularioRegistro(TestData.usuarioValido);
  await expect(registerPage.registerButton).toBeEnabled();
});

test('TC4-Verificar redireccionamiento a página de inicio de sesión al hacer clic ', async ({ page }) => {
  const email = (TestData.usuarioValido.email).split('@')[0] + Date.now().toString() + '@' + (TestData.usuarioValido.email).split('@')[1];
  TestData.usuarioValido.email = email;
  await registerPage.completarYEnviarFormulario(TestData.usuarioValido);
  await expect(page).toHaveURL('http://localhost:3000/login');
});

test('TC5-Verificar registro exitoso con datos validos', async ({ page }) => {
  const email = (TestData.usuarioValido.email).split('@')[0] + Date.now().toString() + '@' + (TestData.usuarioValido.email).split('@')[1];
  TestData.usuarioValido.email = email;
  await test.step('Registrar un usuario y enviar el formulario', async () => {
    await registerPage.completarYEnviarFormulario(TestData.usuarioValido);
  });
  await expect(page.getByText('Registro exitoso!')).toBeVisible();
});

test('TC6-Verificar que no se puedan repetir usarios con el mismo email', async ({ page }) => {
  const email = (TestData.usuarioValido.email).split('@')[0] + Date.now().toString() + '@' + (TestData.usuarioValido.email).split('@')[1];
  TestData.usuarioValido.email = email;
  await registerPage.completarYEnviarFormulario(TestData.usuarioValido);
  await expect(page.getByText('Registro exitoso!')).toBeVisible();
  await registerPage.visitarPaginaRegistro();
  await registerPage.completarYEnviarFormulario(TestData.usuarioValido);
  await expect(page.getByText('Email already in use')).toBeVisible();
  await expect(page.getByText('Email already in use')).not.toBeVisible();
});