import { Given,When,Then} from "@cucumber/cucumber";
import UploadPage from "../pages/UploadPage";

Given('el usuario ingresa a la pagina web', async function () {
  this.uploadPage = new UploadPage(this.page);
    await this.uploadPage.navigate();
  
});
When ('selecciono la opcion Upload',async function () {
    await this.uploadPage.selectOptionUpload();
});
When ('cargo el documento {string}, con el formato {string}', async function (file:string,formatype:string) {
   await this.uploadPage.selectFile(file,formatype);  
});
