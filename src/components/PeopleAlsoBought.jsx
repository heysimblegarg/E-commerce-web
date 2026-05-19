import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import axios from "../lib/axios";

const PeopleAlsoBought = () => {
    const [recommendations, setRecommendations] = useState([]);
    const [isLoading, setisLoading] = useState(true);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                const res = await axios.get("/products/recommendations");
                setRecommendations(res.data);
            } catch (error) {
                console.error("Error fetching recommendations:", error);
            } finally {
                setisLoading(false);
            }
        };
        fetchRecommendations();
    }, []);

    if (isLoading) return null;

    return (
        <div className="mt-8">
            <h3 className="text-2xl font-semibold text-emerald-400 mb-4">People also bought</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendations.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default PeopleAlsoBought;