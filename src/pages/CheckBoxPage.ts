import{Page,expect} from "@playwright/test";
export default  class CheckBoxPage {

    constructor(private page:Page){}

    private Elements = {
        selectionOptionCheckBoxBtn:"//button[contains(text(),'Check Box')]",
        OptionChbo:"//*[@id='checkbox']//input",  
    }
    async navigate(){
        await this.page.goto(process.env.BASEURL!,{timeout:10000});
    }

    async selectOptionCheckBox(){
        await this.page.click(this.Elements.selectionOptionCheckBoxBtn);
    }

     async selectOption(option:string){
        let Cbo = this.page.locator(this.Elements.OptionChbo);
        for(let i=0;i<await Cbo.count();i++){
          if ((await Cbo.nth(i).evaluate(el =>el.nextSibling?.textContent?.trim()))===option) 
            return await Cbo.nth(i).click();
        
        }
    }
}
       