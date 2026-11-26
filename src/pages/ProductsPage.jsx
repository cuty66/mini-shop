import { useState } from "react";
import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProducts";

export default function ProductPage(){
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [page, setPage] = useState(1);
    console.log("page:", page);
    const {    
    data,
    isLoading,
    isError,
    refetch,
    mutate,
    reset,
    isPending,
    isMutationError,
    isSuccess } = useProducts(page);

    if (isLoading) {
        return <p>Loading...</p>;
    }
    if (isError) {
        return <p>Something went wrong</p>;
    }
    return(
        <div className="product-page">
            <div className="container">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Product title"
                />
                <input
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Product price"
                />
                <button onClick={refetch}>
                    Refetch
                </button>
                <button onClick={() => {
                    if(!title || !price) {
                        return
                    }
                    mutate(
                        {
                            title: title,
                            price: price,
                        },
                        {
                            onSuccess: () => {
                                setTitle("");
                                setPrice("");
                            }
                        }
                    )}
                }>
                     {isPending ? "Adding..." : isSuccess ? "Added" : "Add Product"}
                </button>
                {isMutationError && <p>Failed to add product</p>}
                <div className="product-list">
                    {   
                        data && data?.products.length > 0 && (
                            data?.products.map((product) => 
                                <ProductCard 
                                    key={product.id} 
                                    title={product.title} 
                                    price={product.price}
                                    category={product.category}
                                    product_id={product.id}
                                    page={page}
                                />
                        )
                    )}
                </div>

                <div>
                    <button onClick={() => setPage(page - 1)}>Previous</button>

                    <span>{page}</span>

                    <button onClick={() => setPage(page + 1)}>Next</button>
                </div>
            </div>
        </div>
    )
}