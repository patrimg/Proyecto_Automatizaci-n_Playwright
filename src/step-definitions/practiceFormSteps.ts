import { Given, When, Then } from "@cucumber/cucumber";
import practiceFormPage from "../pages/PracticeFormPage"

Given('que el usuario ingresa a la página web de practice form', async function () {
    this.practiceForm = new practiceFormPage(this.page);
    await this.practiceForm.navigate();
});

When('selecciona la opcion Practice Form', async function () {
    await this.practiceForm.selectOptionTextBox(); 
});

When ('digito {string} en el campo nombre', async function(name:string) {
    await this.practiceForm.FirstName(name);
    
});
When ('ingreso {string} en el campo apellido', async function(lastName:string) {
    await this.practiceForm.LastName(lastName);
    
} );
When ('escribo {string} en el campo email', async function(email:string) {
    await this.practiceForm.fillEmail(email);
    
} );
When ('ingreso {string} en el campo mobile', async function(number:string) {
    await this.practiceForm.fillPhone(number);  
});
When ('Selecciono {string} en el campo genero', async function(gender:string) {
    await this.practiceForm.selectGender(gender);
});

When('digito la fecha {string} en el campo Date of Birth', async function (date:string) {
    await this.practiceForm.enterDate(date);
});

When('ingreso {string} en el campo subject', async function (subject:string) {
    await this.practiceForm.fillSubject(subject);
});

When('ingreso la opción {string} del estado', async function (state:string) {
    await this.practiceForm.SelectState(state);
});

When('selecciono la opcion {string} de los hobbies', async function (option:string) {
    await this.practiceForm.optionHobbiesRb(option);
});

When('digito {string} en el campo Address', async function (text:string) {
    await this.practiceForm.textAdrress(text);
});

When('hago click en boton submit', async function () {
    await this.practiceForm.ClickSubmint();
});
Then ('Verifico el mensaje {string}', async function (msgValidate:string) {
    await this.practiceForm.ValidationMessage(msgValidate);
});





