export class LoginPage{
    constructor(page){
        this.page=page;
        this.usernameInput = "#loginusername";
        this.passwordInput = "#loginpassword";
        this.loginlink ="#login2"
        this.loginbutton = "//button[normalize-space()='Log in']"
    }

    async goToLoginPage(){
        await this.page.goto("https://www.demoblaze.com/index.html");
    }

    async Login(username,password){
        await this.page.locator(this.loginlink).click();
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.loginbutton).click();
    }
}
