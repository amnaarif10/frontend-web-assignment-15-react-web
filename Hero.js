function Hero({ products, onAddToCart }) {
    return (
        <div id="hero-bar">
            <div className="bg-img">
                <img src="daraz-banner.png" alt="Daraz Mega Sale Banner" width="100%" />
            </div>

            <div className="product-grid">
                {products.length === 0 ? (
                    <p className="empty-msg">Empty.</p>
                ) : (
                    products.map((item) => (
                        <div className="product-card" key={item.id}>
                            <div className="image-container">
                                <span className="sale-tag">{item.tag}</span>
                                <div className="img-placeholder">
                                    <img src={item.img} alt={item.title} />
                                </div>
                            </div>
                            <p className="product-title">{item.title}</p>
                            <h4>Rs.{item.price.toLocaleString()}</h4>
                            <button
                                type="button"
                                className="add-cart-btn"
                                onClick={() => onAddToCart(item)}
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Hero;