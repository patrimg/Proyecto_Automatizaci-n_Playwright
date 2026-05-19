import{Given, When, Then} from "@cucumber/cucumber";        
import SelectOptionPage from "../pages/SelectOptionPage";

Given('el usuario ingresa al sitio web', async function () {
    this.selectOption = new SelectOptionPage(this.page);
    await this.selectOption.navigate();
});   
When ('selecciono la opción selectOption', async function () {
 await this.selectOption.selectOptionP();
 
});

When ('selecciono la opción {string} de la lista',  async function (country: string) {
    await this.selectOption.selectCountry(country);
});