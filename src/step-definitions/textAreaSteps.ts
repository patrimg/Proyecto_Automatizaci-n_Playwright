import { Given, When,Then } from "@cucumber/cucumber";
import TextAreaPage from "../pages/TextAreaPage";

Given ('el usuario ingresa a la web',async function () {
 this.textAreaPage = new TextAreaPage(this.page);
 await this.textAreaPage.navigateURL();   
});

When ('selecciono la opción text Area', async function () {
   await this.textAreaPage.selectionOptionTextArea();
})
When ('ingreso el texto {string}',async function (text:string) {
   await this.textAreaPage.enterTextArea(text); 
})