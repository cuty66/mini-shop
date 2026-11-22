export default function ProductCard({title, category, price}) {
    return(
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
            </div>
        </div>
    )
};