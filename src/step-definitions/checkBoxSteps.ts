import { Given,When,Then} from "@cucumber/cucumber";
import CheckBoxPage from "../pages/CheckBoxPage";

Given('que el usuario ingresa a la web', async function () {
  this.checkBox = new CheckBoxPage(this.page);
  await this.checkBoxPage.navigate();
  
});
When ('selecciono la opcion check_Box',async function () {
    await this.checkBox.selectOptionCheckBox();
});
When ('selecciono la opcion {string}',async function (option:string) {
   await this.checkBox.selectOption(option)  
});

