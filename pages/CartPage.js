export class CartPage{
    constructor(page){
        this.page=page;
        this.totalProducts = "//tbody//td[2]"};

async checkProductInCart(productName){
    const products = await this.page.$$(this.totalProducts);
    for(const product of products){
        if(await product.textContent() === productName){
            return true;
        }
    }
    return false;
}
};