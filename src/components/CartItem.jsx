import { Minus, Plus, Trash } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";

const CartItem = ({ item }) => {
    const { removeFromCart, updateQuantity } = useCartStore();

    return (
        <div className="rounded-lg border border-gray-700 bg-gray-800 p-4 shadow-sm md:p-6">
            <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">
                <div className="shrink-0 md:order-1">
                    <img className="h-20 w-20 rounded object-cover" src={item.image} alt={item.name} />
                </div>

                <label htmlFor="counter-input" className="sr-only">
                    Choose quantity:
                </label>

                <div className="flex items-center justify-between md:order-3 md:justify-end">
                    <div className="flex items-center">
                        <button
                            type="button"
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-600 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                        >
                            <Minus className="h-2.5 w-2.5 text-gray-300" />
                        </button>
                        <input
                            type="text"
                            className="w-10 shrink-0 border-0 bg-transparent text-center text-sm font-medium text-white focus:outline-none focus:ring-0"
                            value={item.quantity}
                            readOnly
                        />
                        <button
                            type="button"
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-600 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                        >
                            <Plus className="h-2.5 w-2.5 text-gray-300" />
                        </button>
                    </div>

                    <div className="text-end md:order-4 md:w-32">
                        <p className="text-base font-bold text-emerald-400">${item.price}</p>
                    </div>
                </div>

                <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
                    <p className="text-base font-medium text-white hover:text-emerald-400 hover:underline">
                        {item.name}
                    </p>
                    <p className="text-sm text-gray-400">{item.description}</p>

                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => removeFromCart(item._id)}
                            className="inline-flex items-center text-sm font-medium text-red-400 hover:text-red-300 hover:underline"
                        >
                            <Trash className="mr-1.5 h-4 w-4" />
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default CartItem;