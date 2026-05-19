import { Given,When,Then} from "@cucumber/cucumber";
import RadioButtonPage from "../pages/RadioButtonPage";

Given('que el usuario ingresa a la web para seleccionar el Radio Button', async function () {
  this.radioButton = new RadioButtonPage(this.page);
  await this.radioButton.navigate();
  
});
When ('selecciono la opcion Radio Button',async function () {
    await this.radioButton.selectOptionRadioButton();
});
When ('selecciono la opcion {string}, para el elemento Radio Button', async function (option:string) {
   await this.radioButton.OptionRadioButton(option);  
});

