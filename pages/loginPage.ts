import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    //readonly dashboardTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('input[name="email"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.getByTestId('boton-login');
    }

    async visitarLogin() {
        await this.page.goto('http://localhost:3000/login');
        await this.page.waitForLoadState('networkidle');
    }

    async completarFormularioLogin(usuario: { email: string, password: string }) {
        await this.emailInput.fill(usuario.email);
        await this.passwordInput.fill(usuario.password);
    }

    async clicBotonLogin() {
        await this.loginButton.click();
    }

    async completarYHacerLogin(usuario: { email: string, password: string }) {
        await this.completarFormularioLogin(usuario);
        await this.clicBotonLogin();
    }
}
