/* Paso tres aca esta palabra valida las validaciones*/

import{Page,expect} from "@playwright/test";
export default  class TextBoxPage {

    constructor(private page:Page){}

    private Elements = {

        selectionOptionTextBoxBtn:"//button[contains(text(),'Text Box')]",
        nameInput:"//*[@id='nameText']",
        emailInput:"//*[@id='emailText']",
        sendBtn:"//*[@id='textbox']/div/button",
        validateLbl:"//*[@id='textBoxMessage']",
    }

    
    async navigate(){
       await this.page.goto(process.env.BASEURL!,{timeout:10000});
    }

     async selectOptionTextBox(){
        await this.page.click(this.Elements.selectionOptionTextBoxBtn);
    }
    async fillName(name:string){
        await this.page.fill(this.Elements.nameInput,name);

    }
    async fillEmail(email:string){
        await this.page.fill(this.Elements.emailInput,email);
    }

    async sendBtn(){
     await this.page.click(this.Elements.sendBtn)
    }
    async validateForm(msgValidate:string){
        //aqui vamos a validar que el mensaje de después de ingresar los valores sea: Datos enviado correctamente
        // solamente para validaciones se usa el locator y va a apuntar al elemento que contiene el elemento que contiene el mensaje de validar
        await expect(this.page.locator(this.Elements.validateLbl)).toHaveText(msgValidate);
    }
}