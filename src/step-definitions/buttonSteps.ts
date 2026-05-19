import { Given,When,Then} from "@cucumber/cucumber";
import ButtonsPage from "../pages/ButtonsPage";

Given('un usuario ingresa a la pagina web', async function () {
  this.buttons = new ButtonsPage(this.page);
    await this.buttons.navigate();
  
});
When ('selecciono la opcion Buttons',async function () {
    await this.buttons.selectOptionButton();
});
When ('hago click en la opcion Enviar', async function () {
   await this.buttons.clickButton();  
});
Then ('valido el mensaje {string}', async function (msgValidate:string) {
   await this.buttons.ValidationMessage(msgValidate)
});
