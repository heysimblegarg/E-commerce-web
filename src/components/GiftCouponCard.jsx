import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useCartStore } from "../stores/useCartStore";

const GiftCouponCard = () => {
    const [userInputCode, setUserInputCode] = useState("");
    const { coupon, isCouponApplied, applyCoupon, getMyCoupon, removeCoupon } = useCartStore();

    useEffect(() => {
        getMyCoupon();
    }, [getMyCoupon]);

    useEffect(() => {
        if (coupon) {
            setUserInputCode(coupon.code);
        }
    }, [coupon]);

    const handleApplyCoupon = () => {
        if (!userInputCode) return;
        applyCoupon(userInputCode);
    };

    const handleRemoveCoupon = () => {
        setUserInputCode("");
        removeCoupon();
    };

    return (
        <motion.div
            className="space-y-4 rounded-lg border border-gray-700 bg-gray-800 p-4 shadow-sm sm:p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div className="space-y-4">
                <div>
                    <label htmlFor="voucher" className="mb-2 block text-sm font-medium text-white">
                        Do you have a voucher or gift card?
                    </label>
                    <input
                        type="text"
                        id="voucher"
                        className="block w-full rounded-lg border border-gray-600 bg-gray-700 p-2.5 text-sm text-white placeholder-gray-400 focus:border-emerald-500 focus:ring-emerald-500"
                        placeholder=""
                        value={userInputCode}
                        onChange={(e) => setUserInputCode(e.target.value)}
                        required
                    />
                </div>
                <motion.button
                    type="button"
                    className="flex w-full items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleApplyCoupon}
                >
                    Apply Coupon
                </motion.button>
                {isCouponApplied && coupon && (
                    <div className="mt-4">
                        <h3 className="text-lg font-medium text-emerald-400 mb-2">Applied Coupon</h3>

                        <div className="flex items-center justify-between p-2 bg-emerald-800 rounded-lg">
                            <div>
                                <span className="text-white font-medium">{coupon.code}</span>
                                <span className="ml-2 text-emerald-300">({coupon.discountPercentage}% OFF)</span>
                            </div>
                            <button
                                onClick={handleRemoveCoupon}
                                className="text-red-400 hover:text-red-300"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                )}
            </div>
            {coupon && (
                <div className="mt-4">
                    <h3 className="text-lg font-medium text-emerald-400 mb-2">Your Available Coupon:</h3>

                    <div className="p-2 bg-gray-700 border border-gray-600 rounded-lg">
                        <span className="text-white font-medium">{coupon.code}</span>
                        <span className="ml-2 text-emerald-300">
                            {coupon.discountPercentage}% OFF
                        </span>
                    </div>
                </div>
            )}
        </motion.div>
    );
};
export default GiftCouponCard;