import { Page, expect } from "@playwright/test";
export default class TextAreaPage {

    constructor(private page: Page) { }

    private Elements = {

        selectionOptionTextAreaBtn: "//button[contains(text(),'Text Area')]",
        textAreaTxtArea: "(//*[@id='textArea'])[2]",

    }

    async navigateURL() {
        await this.page.goto(process.env.BASEURL!, { timeout: 6000 });
    }
    async selectionOptionTextArea() {
        await this.page.click(this.Elements.selectionOptionTextAreaBtn);
    }
    async enterTextArea(text: string) {
        await this.page.fill(this.Elements.textAreaTxtArea, text);

    }

}  