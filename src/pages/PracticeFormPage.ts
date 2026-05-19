import { Page, expect } from "@playwright/test";
export default class PracticeFormPage {

    constructor(private page: Page) { }


    private Elements = {

        selectionOptionTextBoxBtn:"//button[contains(text(),'Practice Form')]",
        nameInput:"//*[@id='firstName']",
        lastNameInput: "//*[@id='lastName']",
        emailInput:"//*[@id='email']",
        phoneInput:"//*[@id='mobile']",
        selectOptionGen:"//*[@id='gender']",
        inputDate:"//input[@type='date']",
        subjectInput:"//*[@id='subject']",
        selectOptionCountry:"//*[@id='state']",
        OptionChbox:"//*[@id='sports']",
        textAreaTaddress:"//*[@id='textarea']",
        optionButtonBtn:"//*[@id='practiceForm']/div/button",
        ValidationMessagelbl:"//*[@id='formResult']",


    }
    async navigate() {
        await this.page.goto(process.env.BASEURL!, { timeout: 10000 });
    }
    async selectOptionTextBox() {
        await this.page.click(this.Elements.selectionOptionTextBoxBtn)
    }
    async FirstName(name: string) {
        await this.page.fill(this.Elements.nameInput, name)
    }
    async LastName(lastName: string) {
        await this.page.fill(this.Elements.lastNameInput, lastName)
    }
    async fillEmail(email: string) {
        await this.page.fill(this.Elements.emailInput, email)
    }
    async fillPhone(number: string) {
        await this.page.fill(this.Elements.phoneInput, number)
    }
    async selectGender(gender:string){
        await this.page.selectOption(this.Elements.selectOptionGen,gender);
    }
    async enterDate (date:string) {
       await this.page.type(this.Elements.inputDate,date);
    }
    async fillSubject(subject:string){
    await this.page.fill(this.Elements.subjectInput,subject)
    }
    async SelectState(state:string){
        await this.page.selectOption(this.Elements.selectOptionCountry, state);
    }
    async optionHobbiesRb(option:string){
        let Cbo = this.page.locator(this.Elements.OptionChbox);
        for(let i=0;i<await Cbo.count();i++){
            if((await Cbo.nth(i).evaluate(el =>el.nextSibling?.textContent?.trim()))===option) 
                return await Cbo.nth(i).click();
        }

    }

    async textAdrress(text:string){
        await this.page.fill(this.Elements.textAreaTaddress, text);
    }

 async ClickSubmint(){
    await this.page.click(this.Elements.optionButtonBtn)
 }
 async ValidationMessage (msgValidate:string) {
    await expect(this.page.locator(this.Elements.ValidationMessagelbl)).toHaveText(msgValidate);
 }

}