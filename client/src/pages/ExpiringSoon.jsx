import React from 'react'

const ExpiringSoon = () => {
    return (
        <section className="bg-[#001b36] text-white pt-20 pb-10 relative">
            <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-green-400 text-lg font-semibold">Features</h3>
                <h1 className="text-5xl font-bold mt-2">Expiry Date Tracking</h1>
                <p className="mt-4 text-gray-300">
                    Keep a vigilant eye on expiry dates, ensuring you never ship out expired products to your customers.
                </p>
                <button className="mt-8 px-6 py-3 border border-white rounded-full hover:bg-white hover:text-[#001b36] transition">
                    Get in Touch
                </button>
            </div>

            {/* SVG Wavy Divider */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
                <svg
                    className="relative block w-[calc(100%+1.3px)] h-[80px]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M985.66 83.49C906.67 111.53 823.78 125.59 740 124.25c-82.89 1.34-165.67-12.36-247.56-32.91C334.34 68.82 167.17 34.41 0 0v120h1200V0C1110.17 31.36 1038.56 55.45 985.66 83.49z"
                        fill="#4CAF74"   // 👈 bottom color
                    ></path>
                </svg>
            </div>
        </section>

    )
}

export default ExpiringSoon