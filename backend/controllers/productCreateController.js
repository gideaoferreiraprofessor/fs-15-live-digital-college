import Product from "../models/product.js"

async function productCreateController(request, response) {
    const data = {
        name: request.body.name,
        category: request.body.category || "Moda",
        description: request.body.description,
        price: request.body.price,
        stock: request.body.stock,
        image: request.file.originalname
    }
    
    const product = await Product.create(data)
    return response.json(product)
}

export default productCreateController
