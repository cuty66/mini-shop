import {useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/products";

export function getProductsQueryOptions(page) {
    const limit = 10;
    const skip = (page - 1) * limit;

    return {
        queryKey: ["products", page],
        queryFn: () => getProducts({ limit, skip }),
        staleTime: 10000,
        placeholderData: (previousData) => previousData,
    };
}

export default function useProducts(page){
    const { data, isLoading, isError, isFetching, refetch } = useQuery(
        getProductsQueryOptions(page)
    );


    return {
        data, 
        isLoading, 
        isError, 
        isFetching,
        refetch,
    }
}