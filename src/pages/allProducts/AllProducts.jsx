import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import products from '../../mui/products';
import ProductCard from '../../components/ProductCard';

const AllProducts = () => {
    const location = useLocation();

    // Get initial filter from URL query param
    const getInitialFilter = () => {
        const params = new URLSearchParams(location.search);
        const catParam = params.get('category');
        return catParam || 'All';
    };

    const [filter, setFilter] = useState(getInitialFilter());

    // Update filter if URL changes
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const catParam = params.get('category');
        if (catParam) {
            setFilter(catParam);
        }
    }, [location]);

    const allProductsArray = [
        ...(products.FlashSales?.map(p => ({ ...p, category: 'FlashSales' })) || []),
        ...(products.BestSelling?.map(p => ({ ...p, category: 'BestSelling' })) || []),
        ...(products.ExploreData?.map(p => ({ ...p, category: 'Explore' })) || []),
        // ...(products.Arrival?.map(p => ({ ...p, category: 'Arrival' })) || [])
    ];

    const categories = [
        { id: 'All', label: 'All Products' },
        { id: 'FlashSales', label: 'Flash Sales' },
        { id: 'BestSelling', label: 'Best Selling' },
        { id: 'Explore', label: 'Explore' },
        // { id: 'Arrival', label: 'New Arrivals' }
    ];

    // Simple filtering logic
    const filteredProducts = filter === 'All'
        ? allProductsArray
        : allProductsArray.filter(product => product.category === filter);

    return (
        <div className="all-products-page py-10 px-4 sm:px-10 min-h-screen bg-[#fafafa]">
            <div className="container w-[90%] mx-auto">
                <div className="header mb-12 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 border-b border-gray-100 pb-10">
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-[20px] h-[40px] bg-[var(--card-color)] rounded-[4px]"></div>
                            <span className="text-[var(--card-color)] font-semibold font-[Poppins] tracking-wide uppercase text-sm">Collections</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold font-[Inter] tracking-tight text-gray-900">Our Entire Inventory</h1>
                        <p className="text-sm font-[Poppins] text-gray-500 mt-2">Discover our curated selection of {filteredProducts.length} premium items</p>
                    </div>

                    {/* Category Filter */}
                    <div className="filters flex gap-3 overflow-x-auto pb-4 w-full lg:w-auto scrollbar-hide py-2">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setFilter(cat.id)}
                                className={`px-6 py-3 whitespace-nowrap rounded-[4px] text-sm font-[Poppins] font-medium transition-all duration-300 ${filter === cat.id
                                    ? 'bg-[var(--card-color)] text-white shadow-lg'
                                    : 'bg-white border border-gray-200 hover:border-[var(--card-color)] hover:text-[var(--card-color)] text-gray-700'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="products-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-10">
                    {filteredProducts.map((product, index) => (
                        <div key={`${product.id}-${index}`} className="opacity-0 translate-y-4 animate-fade-in" style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-[20px] border-2 border-dashed border-gray-200 mt-10">
                        <p className="text-gray-500 font-[Poppins] text-lg">No products found in this category.</p>
                        <button
                            onClick={() => setFilter('All')}
                            className="mt-6 px-10 py-3 bg-black text-white rounded-full font-medium hover:bg-opacity-80 transition-all shadow-lg"
                        >
                            View All Products
                        </button>
                    </div>
                )}
            </div>

            {/* Custom Premium Styles */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};

export default AllProducts;