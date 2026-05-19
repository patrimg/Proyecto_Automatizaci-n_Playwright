import{Page,expect} from "@playwright/test";
export default  class ButtonPage {

    constructor(private page:Page){}

    private Elements = {
        selectionOptionButtonBtn: "//button[contains(text(),'Buttons')]",
       optionButtonBtn: "//*[@id='buttons']/div/button",  
       ValidationMessagelbl:"//*[@id='textButton']",
    }
    async navigate(){
        await this.page.goto(process.env.BASEURL!,{timeout:10000});
    }

    async selectOptionButton(){
        await this.page.click(this.Elements.selectionOptionButtonBtn);
    }
    async clickButton() {
        await this.page.click(this.Elements.optionButtonBtn);

    }
    async ValidationMessage(msgValidate:string) {
        await expect(this.page.locator(this.Elements.ValidationMessagelbl)).toHaveText(msgValidate);

    }
}