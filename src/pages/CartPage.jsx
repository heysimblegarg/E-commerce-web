import { useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../stores/useCartStore";
import CartItem from "../components/CartItem";
import PeopleAlsoBought from "../components/PeopleAlsoBought";
import OrderSummary from "../components/OrderSummary";
import GiftCouponCard from "../components/GiftCouponCard";

const CartPage = () => {
    const { cart, getCartItems } = useCartStore();

    useEffect(() => {
        getCartItems();
    }, [getCartItems]);

    return (
        <div className="py-8 md:py-16">
            <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                <div className="mt-6 sm:mt-8 md:gap-6 lg:flex lg:items-start xl:gap-8">
                    <motion.div
                        className="mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <div className="space-y-6">
                            <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:p-6">
                                <p className="text-xl font-semibold text-gray-900 dark:text-white">Shopping Cart</p>

                                <div className="mt-6 md:gap-6 lg:flex lg:items-start xl:gap-8">
                                    <div className="mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl">
                                        <div className="space-y-6">
                                            {cart.length === 0 ? (
                                                <EmptyCartUI />
                                            ) : (
                                                cart.map((item) => <CartItem key={item._id} item={item} />)
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {cart.length > 0 && <PeopleAlsoBought />}
                    </motion.div>

                    {cart.length > 0 && (
                        <motion.div
                            className="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <OrderSummary />
                            <GiftCouponCard />
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default CartPage;

const EmptyCartUI = () => (
    <motion.div
        className="flex flex-col items-center justify-center space-y-4 py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
    >
        <ShoppingCart className="h-24 w-24 text-gray-300" />
        <h3 className="text-2xl font-semibold ">Your cart is empty</h3>
        <p className="text-gray-500">Looks like you haven't made any choice yet.</p>
        <Link
            className="mt-4 rounded-md bg-emerald-500 px-6 py-2 text-white transition-colors hover:bg-emerald-600"
            to="/"
        >
            <LinkIcon className="mr-2 inline h-4 w-4" />
            Start Shopping
        </Link>
    </motion.div>
);