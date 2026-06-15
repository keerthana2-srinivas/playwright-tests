import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePages";
import { testData } from "../utils/TestData";

export class LoginPage extends BasePage{
    private readonly username:Locator;
    private readonly password:Locator;
   // private readonly  loginButton: Locator;
    
    constructor(page:Page){
        super(page);
        this.username = this.page.getByPlaceholder("Username");
        this.password = this.page.getByPlaceholder("Password");
        //this.loginButton = this.page.getByRole("button",{name:"Login"});

    }

    loginButton():Locator{
        return this.page.getByRole("button",{name:"Login"});
    }

  async login(url: string, userName: string, passWord: string, p0: void){
        await this.navigate(url);
        await this.username.fill(userName);
        await this.password.fill(passWord);
        await this.loginButton().click();
        await this.page.waitForTimeout(2000);
    }
    }



