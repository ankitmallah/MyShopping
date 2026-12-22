import "./LatestProducts.css";
function LatestProducts() {

    // Dummy Product Data (Later API Data)
    const products = [
        {
            id: 1,
            name: "Wireless Headphones",
            price: 1499,
            image: "https://placehold.co/400x300"
        },
        {
            id: 2,
            name: "Smart Watch",
            price: 2499,
            image: "https://placehold.co/400x300"
        },
        {
            id: 3,
            name: "Running Shoes",
            price: 1999,
            image: "https://placehold.co/400x300"
        },
        {
            id: 4,
            name: "Premium Backpack",
            price: 999,
            image: "https://placehold.co/400x300"
        }
    ];

    return (
        <>
            <div className="container py-5">

                {/* Section Heading */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Latest Products</h2>
                    <p className="text-muted">
                        Explore our latest collection and exclusive products.
                    </p>
                </div>

                {/* Product Cards */}
                <div className="row g-4">

                    {products.map((product) => (

                        <div className="col-12 col-sm-6 col-lg-3" key={product.id}>

                            <div className="card h-100 shadow-sm border-0">

                                <img
                                    src={product.image}
                                    className="card-img-top"
                                    alt={product.name}
                                />

                                <div className="card-body text-center">

                                    <h5 className="card-title fw-semibold">
                                        {product.name}
                                    </h5>

                                    <p className="card-text fw-bold text-primary">
                                        ₹{product.price}
                                    </p>

                                    <button className="btn btn-primary w-100">
                                        Buy Now
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </>
    );
}

export default LatestProducts;