import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProducts, addProduct } from "../api/products";

export default function useProducts(){
    const queryClient = useQueryClient();
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ["products"],
        staleTime: 10000,
        queryFn: getProducts,
    });


    const {
        mutate,
        reset,
        isPending,
        isError: isMutationError,
        isSuccess
    } = useMutation({
        mutationFn: addProduct,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["products"],
            });
            setTimeout(() => {
                reset();
            }, 2000);
        },
        onError: (error) => {
            console.log(error)
        }
    });


    return {
        data, 
        isLoading, 
        isError, 
        refetch,
        mutate,
        reset,
        isPending,
        isMutationError,
        isSuccess,
    }
}