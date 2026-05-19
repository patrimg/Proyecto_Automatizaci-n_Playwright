import { Page, expect } from "@playwright/test";
export default class UploadPage {

    constructor(private page: Page) { }

    private Elements = {
        selectionOptionUploadBtn: "//button[contains(text(),'Upload & Download')]",
        selectFile: "//*[@id='archivo']",

    }
    async navigate() {
        await this.page.goto(process.env.BASEURL!, { timeout: 10000 });
    }

    async selectOptionUpload() {
        await this.page.click(this.Elements.selectionOptionUploadBtn);
    }
    async selectFile(file: string, formatype: string) {
        await this.page.locator(this.Elements.selectFile).setInputFiles("src/files/" + file + formatype);
        await this.page.waitForTimeout(10000);//los tiempos en duro no son recomendables //se utilizan los tiempos dinamicos.
    }

}