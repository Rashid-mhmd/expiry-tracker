import avoidWaste from '../assets/avoidWaste.jpg';
import awareness from '../assets/awareness.jpg';
import saveCosts from '../assets/saveCosts.jpg';
export default function AwarenessSection() {
    return (

        <section className="w-full py-32">
            <div className="flex items-center justify-between max-w-6xl mx-auto px-6 my-25">
                <div className="w-[80%] pr-6">
                    <h2 className="text-2xl font-bold-600 text-gray-800 mb-4">
                        Prevent Expiry Waste
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        Encourage users to monitor expiry dates closely so that products
                        are used or sold before they expire. By tracking efficiently, you
                        can reduce waste, save money, and contribute to a more sustainable
                        environment.
                    </p>
                </div>


                <div className="w-[20%] flex justify-end">
                    <img
                        src={avoidWaste}
                        alt="Reduce waste illustration"
                        className="w-50 h-auto object-contain rounded-sm shadow-md"
                    />
                </div>
            </div>
            <hr className="mx-auto border-gray-300 border-t-[2px] w-0 animate-drawLine" />

            <div className="flex items-center justify-between max-w-6xl mx-auto px-6 my-30">

                <div className="w-[20%] flex justify-start">
                    <img
                        src={saveCosts}
                        alt="Reduce waste illustration"
                        className="w-50 h-auto object-contain rounded-sm shadow-md"
                    />
                </div>
                <div className="w-[80%] pr-6">
                    <h2 className="text-2xl font-bold-600 text-gray-800 mb-4">
                        Save costs
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        Reduce financial losses caused by expired inventory and overstocking.
                    </p>
                </div>



            </div>
            <hr className="mx-auto border-gray-300 border-t-[2px] w-0 animate-drawLine" />

            <div className="flex items-center justify-between max-w-6xl mx-auto px-6 mt-30">
                <div className="w-[80%] pr-6">
                    <h2 className="text-2xl font-bold-600 text-gray-800 mb-4">
                        Increase Awareness
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        Educate users on how small changes in tracking and organization can make a big impact on both business and the environment.
                    </p>
                </div>


                <div className="w-[20%] flex justify-end">
                    <img
                        src={awareness}
                        alt="Reduce waste illustration"
                        className="w-50 h-auto object-contain rounded-sm shadow-md"
                    />
                </div>
            </div>
        </section>
    );
}
