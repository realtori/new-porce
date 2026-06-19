
let image = document.querySelector('#img')
let products = []
console.log(image.src);
function app(){
    fetch('javascript/product.json')
    .then(response=>response.json())
    .then(data=> {
        products = data;
        console.log(products);
        testimage()
    })

}
function testimage(){
    image.src = products[6].images[0]
    // console.log(products[0].images);
    
}
app()

