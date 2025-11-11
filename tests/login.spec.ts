import { test, expect, Locator } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import TestData from '../data/testData.json';
import { DashboardPage } from '../pages/dashboardPage'; 

let loginPage: LoginPage; //inicializar la variable loginPage
let dashboardpage: DashboardPage; //inicializar la variable dashboardPage

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page); //asignar la instancia de LoginPage a la variable loginPage
    dashboardpage = new DashboardPage(page); //asignar la instancia de dashboardPage a la variable dashboardPage
    await loginPage.visitarLogin();
});

test('TC-7: Verificar que un usuario registrado pueda iniciar sesión con credenciales válidas', async ({ page }) => {
    await loginPage.completarYHacerLogin(TestData.usuarioValido);
    await expect(page.getByText('Inicio de sesión exitoso')).toBeVisible();
    await expect(dashboardpage.dashboardTitle).toBeVisible();
}); 
