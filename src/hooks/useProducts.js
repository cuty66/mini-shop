import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProducts, addProduct, deleteProduct, updateProduct } from "../api/products";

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


    const {
        mutate: mutateDel,
        isPending: isDeletePending,
        isSuccess : isDeleteSuccess,
        reset: resetDel
    } = useMutation({
        mutationFn: deleteProduct,
        onMutate: (variables) => {
            console.log('Optimistic Onmutate', variables);
            const oldData = queryClient.getQueryData(["products"]);
            console.log('oldData', oldData);

            const previousData = oldData;

            queryClient.setQueryData(["products"], (oldData) => {
                const deletedProducts = oldData.products.filter((item) => item.id !== variables);

                return {
                    ...oldData,
                    products: deletedProducts
                }
            })

            return {
                previousData
            }
        },
        onSuccess: (data, productId) => {
            queryClient.invalidateQueries({
                queryKey: ["products"]
            });
            
            setTimeout(() => {
                resetDel();
            }, 2000);
        },
        onError: (error, variables, context) => {
            queryClient.setQueryData(["products"], context.previousData)
            console.log(error);
        }
    });


    const {
        mutate: mutateUpdate, 
        isPending: isUpdatePending,
        isSuccess : isUpdateSuccess,
        reset: resetUpdate
    } = useMutation({
        mutationFn: ({productId, updatedProduct}) => {
            return updateProduct(productId, updatedProduct)
        },
        onMutate: (variables) => {
            console.log("1 - onMutate");
            const oldData = queryClient.getQueryData(["products"]);
            const previousData = oldData;
            console.log(previousData);

            queryClient.setQueryData(["products"], (oldData) => {
                return {
                    ...oldData,
                    products: oldData.products.map((item) => {
                        if (item.id === variables.productId) {
                            return {
                                ...item,
                                ...variables.updatedProduct
                            };
                        }

                        return item;
                    })
                };
            });
            return {
                previousData
            };
        },
        onSuccess: (data, variables, context) => {
            // console.log("context:", context);
            queryClient.setQueryData(["products"], (oldData) => {
                const updatedProducts = oldData.products.map((item) => {
                    if(item.id === data.id) return data;

                    return item
                });
                
                return {
                    ...oldData,
                    products: updatedProducts
                }

            })

            console.log("server data:", data);

            setTimeout(() => {
                resetUpdate();
            }, 2000)
        },

        onError: (error, variables, context) => {
            queryClient.setQueryData(["products"], context.previousData);
            console.log("context:", context);
        }
       
    })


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
        mutateDel,
        isDeletePending,
        isDeleteSuccess,
        resetDel,
        mutateUpdate,
        isUpdatePending,
        isUpdateSuccess,
        resetUpdate
    }
}