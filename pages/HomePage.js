export class HomePage{
    constructor(page){
        this.page=page;
        this.productlist = ".hrefch";
        this.addtocartbtn ="//a[normalize-space()='Add to cart']";
        this.cart="//a[normalize-space()='Cart']";

    }
    async addProductToCart(productName){
        const products = await this.page.$$(this.productlist);
        for(const product of products){
            if(await product.textContent() === productName){
                await product.click();
                break;
            }
        }
    await this.page.on('dialog', async dialog => {
        if(dialog.message() === 'Product added.'){
        await dialog.accept();
    }})
    await this.page.locator(this.addtocartbtn).click();
}
async goToCartPage(){
    await this.page.locator(this.cart).click();
}
}
