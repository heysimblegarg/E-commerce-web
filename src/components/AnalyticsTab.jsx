import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react";
import axios from "../lib/axios";

const COLORS = ["#8B5CF6", "#10B981", "#F59E0B", "#EF4444"];

const AnalyticsTab = () => {
    const [analyticsData, setAnalyticsData] = useState({
        users: 0,
        products: 0,
        totalSales: 0,
        totalRevenue: 0,
    });
    const [dailySalesData, setDailySalesData] = useState([]);

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAnalyticsData = async () => {
            try {
                const response = await axios.get("/analytics");
                setAnalyticsData(response.data.analyticsData);
                setDailySalesData(response.data.dailySalesData);
            } catch (error) {
                console.error("Error fetching analytics data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAnalyticsData();
    }, []);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <AnalyticsCard
                    title="Total Users"
                    value={analyticsData.users}
                    icon={Users}
                    color="from-emerald-500 to-teal-700"
                />
                <AnalyticsCard
                    title="Total Products"
                    value={analyticsData.products}
                    icon={ShoppingBag}
                    color="from-emerald-500 to-green-700"
                />
                <AnalyticsCard
                    title="Total Sales"
                    value={analyticsData.totalSales}
                    icon={TrendingUp}
                    color="from-emerald-500 to-cyan-700"
                />
                <AnalyticsCard
                    title="Total Revenue"
                    value={`$${analyticsData.totalRevenue.toFixed(2)}`}
                    icon={DollarSign}
                    color="from-emerald-500 to-lime-700"
                />
            </div>

            <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
            >
                <div className="bg-gray-800/60 backdrop-blur-md shadow-lg rounded-lg p-6 border border-gray-700">
                    <h3 className="text-lg font-medium mb-4 text-gray-100">Daily Sales</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={dailySalesData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" stroke="#D1D5DB" />
                            <YAxis stroke="#D1D5DB" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "rgba(31, 41, 55, 0.8)",
                                    borderColor: "#4B5563",
                                }}
                                itemStyle={{ color: "#E5E7EB" }}
                            />
                            <Bar dataKey="sales" fill="#10B981" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-gray-800/60 backdrop-blur-md shadow-lg rounded-lg p-6 border border-gray-700">
                    <h3 className="text-lg font-medium mb-4 text-gray-100">Daily Revenue</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={dailySalesData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" stroke="#D1D5DB" />
                            <YAxis stroke="#D1D5DB" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "rgba(31, 41, 55, 0.8)",
                                    borderColor: "#4B5563",
                                }}
                                itemStyle={{ color: "#E5E7EB" }}
                            />
                            <Line type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={3} dot={{ fill: "#8B5CF6", strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>
        </div>
    );
};

const AnalyticsCard = ({ title, value, icon: Icon, color }) => (
    <motion.div
        className={`bg-gradient-to-br ${color} shadow-lg rounded-lg p-6 border border-gray-700`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
    >
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-100">{title}</p>
                <p className="text-3xl font-bold text-white">{value}</p>
            </div>
            <div className="text-white">
                <Icon className="h-8 w-8" />
            </div>
        </div>
    </motion.div>
);

export default AnalyticsTab;