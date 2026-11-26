export async function getProducts({limit, skip}) {
    try {
        const response = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
            if (!response.ok) {
            throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        return data
    } catch(error) {
        console.log(error)
        throw error;
    }
}


export async function addProduct(newProduct) {
    try{
        const response = await fetch('https://dummyjson.com/products/add', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        });
        if (!response.ok) {
            throw new Error("Failed to add product");
        }
        const result = await response.json();
        return result;      

    } catch(error){
        console.log(error)
        throw error;
    }
}



export async function deleteProduct(productId) {
    try{
        const response = await fetch(`https://dummyjson.com/products/${productId}`, {
            method: "DELETE",
        })

        if(!response.ok) {
            throw new Error("Failed to delete product");
        }
        const result = await response.json();
        return result;
    }catch(error){
        console.log(error);
        throw error;
    }
}


export async function updateProduct(productId, updatedProduct) {
    try{
        const response = await fetch(`https://dummyjson.com/products/${productId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedProduct),
        });

        if(!response.ok) {
            throw new Error("Failed to update product");
        }
        const result = await response.json();
        return result;

    }catch(error){
        console.log(error);
        throw error;
    }
}