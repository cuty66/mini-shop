import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/products";

export default function useProducts(page){
    const limit = 10;
    const skip = (page - 1) * limit;

    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ["products", page],
        staleTime: 10000,
        queryFn:  () => getProducts({ limit, skip }),
    });


    return {
        data, 
        isLoading, 
        isError, 
        refetch,
    }
}