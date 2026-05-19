import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Confetti from "react-confetti";
import { CheckCircle, ArrowRight, HandHeart } from "lucide-react";
import axios from "../lib/axios";

const PurchaseSuccessPage = () => {
    const [isProcessing, setIsProcessing] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const handleCheckoutSuccess = async () => {
            const sessionId = new URLSearchParams(window.location.search).get("session_id");

            if (sessionId) {
                try {
                    await axios.post("/payments/checkout-success", {
                        sessionId,
                    });
                } catch (error) {
                    console.log(error);
                    setError("Payment verification failed. Please contact support.");
                } finally {
                    setIsProcessing(false);
                }
            } else {
                setError("No session ID found. Please contact support.");
                setIsProcessing(false);
            }
        };

        handleCheckoutSuccess();
    }, []);

    if (isProcessing) return "Processing...";

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen flex items-center justify-center px-4 relative overflow-hidden">
            <Confetti
                width={window.innerWidth}
                height={window.innerHeight}
                recycle={false}
                numberOfPieces={500}
                gravity={0.1}
            />

            <div className="max-w-md w-full bg-gray-800 rounded-lg shadow-xl overflow-hidden relative z-10">
                <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-center w-16 h-16 mx-auto bg-emerald-100 rounded-full mb-6">
                        <CheckCircle className="text-emerald-600 w-8 h-8" />
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-center text-emerald-400 mb-2">
                        Purchase Successful!
                    </h1>
                    <p className="text-gray-300 text-center mb-2">
                        Thank you for your order. {"We're"} processing it now.
                    </p>
                    <p className="text-emerald-400 text-center text-sm mb-6">
                        {"You'll"} receive an email confirmation shortly.
                    </p>
                    <div className="bg-gray-700 rounded-lg p-4 mb-6">
                        <div className="flex items-center justify-center text-sm text-gray-400 mb-2">
                            <HandHeart className="mr-2 h-5 w-5" />
                            Enjoy your purchase!
                        </div>
                    </div>
                    <div className="space-y-3">
                        <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center">
                            <Link to="/" className="flex items-center">
                                Continue Shopping
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default PurchaseSuccessPage;