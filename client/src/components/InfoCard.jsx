// // export default function InfoCard({ title, value, icon, color }) {
// //     return (
// //         <div
// //             className={`border-2 ${color} rounded-xl p-4 flex flex-col items-center justify-center shadow-sm bg-white`}
// //         >
// //             <span className="text-xs font-semibold text-gray-600 mb-1">
// //                 {title.toUpperCase()}
// //             </span>
// //             <div className="flex">
// //                 <h2 className="text-4xl font-bold text-black">{value}</h2>
// //                 <div className="text-5xl mt-1 text-gray-400 opacity-10">{icon}</div>
// //             </div>
// //         </div>
// //     );
// // }


// export default function InfoCard({ title, value, icon, color }) {
//   return (
//     <div
//       className={`border-2 ${color} rounded-xl p-4 flex flex-col items-center justify-center shadow-sm bg-white
//       transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:-translate-y-1 cursor-pointer`}
//     >
//       <span className="text-xs font-semibold text-gray-600 mb-1 tracking-wide">
//         {title.toUpperCase()}
//       </span>
//       <div className="flex items-center justify-center relative">
//         <h2 className="text-4xl font-bold text-black z-10">{value}</h2>
//         <div className="absolute right-0 text-6xl text-gray-400 opacity-10 transition-opacity duration-300 group-hover:opacity-20">
//           {icon}
//         </div>
//       </div>
//     </div>
//   );
// }








export default function InfoCard({ title, value, icon, color }) {
  return (
    <div
      className={`group border-2 ${color} rounded-2xl px-6 py-5 flex flex-col items-center justify-center 
      gap-2 shadow-sm bg-white transition-all duration-300 ease-out 
      hover:scale-[1.04] hover:shadow-lg hover:-translate-y-1 cursor-pointer`}
    >
      <span className="text-xs font-semibold text-gray-600 mb-2 tracking-wide">
        {title.toUpperCase()}
      </span>

      <div className="flex items-center justify-center gap-3 relative">
        <h2 className="text-4xl font-bold text-black z-10">{value}</h2>
        <div className="absolute right-0 text-6xl text-gray-400 opacity-10 transition-opacity duration-300 group-hover:opacity-20">
          {icon}
        </div>
      </div>
    </div>
  );
}
