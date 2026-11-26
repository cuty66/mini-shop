import { useState } from "react";
import useProductMutations from "../hooks/useProductMutations";
export default function ProductCard({title, category, price, product_id, page}) {
    const {
        mutateDel,
        isDeletePending,
        isDeleteSuccess,
        mutateUpdate,
        isUpdatePending,
        isUpdateSuccess
    } = useProductMutations();

    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(title);
    const [editPrice, setEditPrice] = useState(price);
    return(
        <>
            <div className="product-card">
                <div className="product-card_inner">
                    <h3 className="product-card_title">
                        {title}
                    </h3>
                    <span className="category">
                        {category}
                    </span>
                    <div className="product-card_price">
                        <span>{price}</span>
                    </div>
                    <button onClick={() => {
                        mutateDel({
                            productId: product_id,
                            page: page
                        })
                    }}>
                        {isDeletePending ? 'Loading' : isDeleteSuccess ? 'Deleted !' : 'Delete'}
                    </button>

                    <button onClick={() => setIsEditing(true)}>
                        Update
                    </button>
                </div>
            </div>

            {isEditing && (
                <form onSubmit={(e) => e.preventDefault()}>
                    <input type="text" value={editTitle} onChange={(e) => {setEditTitle(e.target.value)}} />
                    <input type="text" value={editPrice} onChange={(e) => {setEditPrice(e.target.value)}} />
                    <div>
                        <button onClick={() => {
                            mutateUpdate(
                                {
                                    productId: product_id,
                                    page: page,
                                    updatedProduct: {
                                        title: editTitle,
                                        price: editPrice
                                    }
                                },
                                {
                                    onSuccess: () => {
                                        setIsEditing(false);
                                    }
                                }
                            );
                        }}>
                            {isUpdatePending ? 'Loading' : isUpdateSuccess ? 'Submited!' : 'Save'}
                        </button>
                        <button onClick={() => setIsEditing(false)}>Cancel</button>
                    </div>
                </form>
            )}
        </>
    )
};