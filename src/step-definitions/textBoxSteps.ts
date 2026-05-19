/*Paso número dos*/

import { Given,When,Then} from "@cucumber/cucumber";
import TextBoxPage from "../pages/TextBoxPage";

Given('que el usuario ingresa a la página principal', async function () {
  this.textBox = new TextBoxPage(this.page);
  await this.textBoxPage.navigate();
  
});


When('selecciona la opcion Text Box', async function () {
  await this.textBox.selectOptionTextBox();
});

When ('ingreso {string} en el campo nombre', async function (name:string) {
  await this.textBox.fillName(name)
});
When('ingreso {string} en el campo email', async function (email:string) {
  await this.textBox.fillEmail(email)
});
When('hago click en Enviar', async function () {
  await this.textBox.sendBtn()
});
Then('valido el formulario con el mensaje {string}', async function(msgValidate:string) {
  await this.textBox.validateForm(msgValidate);
})