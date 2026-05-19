import { useEffect, useRef } from "react";
import { useUserStore } from "../stores/useUserStore";
import ProductCard from "./ProductCard";

const FeaturedProducts = ({ featuredProducts }) => {
    const { user } = useUserStore();
    const isAdmin = user?.role === "admin";

    return (
        <div className="mt-20">
            <div className="text-center">
                <h2 className="text-5xl sm:text-6xl font-bold text-emerald-400 mb-4">Featured</h2>
                <p className="text-gray-300 text-xl mb-12">Discover our handpicked selection</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {featuredProducts?.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default FeaturedProducts;