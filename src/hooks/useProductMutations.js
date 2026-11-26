import { useMutation, useQueryClient } from "@tanstack/react-query";
import {addProduct, deleteProduct, updateProduct } from "../api/products";

export default function useProductMutations() {
    const queryClient = useQueryClient();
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
        mutationFn: (variables) => {
            return deleteProduct(variables.productId)
        },
        onMutate: (variables) => {
            const oldData = queryClient.getQueryData(["products", variables.page]);

            const previousData = oldData;

            queryClient.setQueryData(["products", variables.page], (oldData) => {
                const deletedProducts = oldData.products.filter((item) => item.id !== variables.productId);

                return {
                    ...oldData,
                    products: deletedProducts
                }
            })

            return {
                previousData
            };

        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["products"]
            });

            setTimeout(() => {
                resetDel();
            }, 2000);
        },
        onError: (error, variables, context) => {
            queryClient.setQueryData(["products", variables.page], context.previousData)
            // console.log(error);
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
            const oldData = queryClient.getQueryData(["products", variables.page]);
            const previousData = oldData;

            queryClient.setQueryData(["products", variables.page], (oldData) => {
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
            queryClient.setQueryData(["products", variables.page], (oldData) => {
                const updatedProducts = oldData.products.map((item) => {
                    if(item.id === data.id) return data;

                    return item
                });
                
                return {
                    ...oldData,
                    products: updatedProducts
                }

            })


            setTimeout(() => {
                resetUpdate();
            }, 2000)
        },

        onError: (error, variables, context) => {
            queryClient.setQueryData(["products", variables.page], context.previousData);
        }
       
    })

    return {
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
        resetUpdate,
    }
}