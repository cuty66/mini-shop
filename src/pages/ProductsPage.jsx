import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import ProductCard from "../components/ProductCard";
import useProducts, {
    getProductsQueryOptions
} from "../hooks/useProducts";

export default function ProductPage(){
    const queryClient = useQueryClient();
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [page, setPage] = useState(1);
    // const [isActive, setIsActive] = useState();

    const {    
    data,
    isLoading,
    isError,
    isFetching,
    refetch,
    mutate,
    isPending,
    isMutationError,
    isSuccess } = useProducts(page);

    const totalPages = Math.ceil(data?.total / 10);
    // const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

    const startPage = Math.max(2, page - 2);
    const endPage = Math.min(totalPages - 1, page + 2);


    const pageNumbers = [];
    for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
    }

    const showLeftDots = startPage > 2;
    const showRightDots = endPage < totalPages - 1;

    const pageItems = [1];

    if(showLeftDots) {
        pageItems.push('...');
    }

    pageItems.push(...pageNumbers);

    if(showRightDots) {
        pageItems.push('...');
    }

    if (totalPages > 1) {
        pageItems.push(totalPages);
    }
    

    useEffect(() => {
        if (page < totalPages) {
            queryClient.prefetchQuery(
                getProductsQueryOptions(page + 1)
            );
        }

        if (page > 1) {
            queryClient.prefetchQuery(
                getProductsQueryOptions(page - 1)
            );
        }
    }, [page, totalPages, queryClient]);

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
                {isFetching && <p>Updating...</p>}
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

                <div className="pagination">
                    <button 
                    disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
                    {pageItems.length > 0 && pageItems.map((item, index) =>  
                        item === "..." ? (
                            <span key={index} className="page-number">
                                ...
                            </span>
                        ): (
                            <span
                                key={index}
                                className={`page-number ${page === item ? "active" : ""}`}
                                onClick={() => setPage(item)}
                            >
                                {item}
                            </span>
                        )
                    )}
                    <button 
                    disabled={page===totalPages}
                    onClick={() =>setPage(page + 1) }>Next</button>
                </div>
            </div>
        </div>
    )
}