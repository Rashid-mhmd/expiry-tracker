// // export default function Card({ title, desc, icon, onClick }) {
// //   return (
// //     <div
// //       onClick={onClick}
// //       className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-blue-200 shadow-sm rounded-2xl p-5 hover:shadow-md transition-all">

// //       <div className="text-4xl mb-3">{icon}</div>
// //       <h3 className="font-semibold text-lg">{title}</h3>
// //       <p className="text-gray-500 text-sm mt-1">{desc}</p>
// //     </div>
// //   );
// // }



// export default function Card({ title, desc, icon, onClick }) {
//   return (
//     <div
//       onClick={onClick}
//       className="group bg-gradient-to-br from-indigo-50 to-blue-50 border border-blue-200 
//       rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transform 
//       transition-all duration-300 ease-out cursor-pointer relative overflow-hidden"
//     >
//       {/* Glow effect on hover */}
//       <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-100/40 to-indigo-100/40 blur-2xl"></div>

//       {/* Icon */}
//       <div className="text-4xl mb-3 text-gray transition-transform duration-300 group-hover:scale-110 relative z-10">
//         {icon}
//       </div>

//       {/* Title */}
//       <h3 className="font-semibold text-lg text-gray-800 relative z-10 group-hover:text-blue-600 transition-colors">
//         {title}
//       </h3>

//       {/* Description */}
//       <p className="text-gray-500 text-sm mt-1 relative z-10 group-hover:text-gray-700 transition-colors">
//         {desc}
//       </p>
//     </div>
//   );
// }





export default function Card({ title, desc, icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group bg-gradient-to-br from-indigo-50 to-blue-50 border border-blue-200 
      rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transform 
      transition-all duration-500 ease-out cursor-pointer relative overflow-hidden flex flex-col justify-center"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-100/40 to-indigo-100/40 blur-2xl"></div>

      {/* Inner container — switches layout on hover */}
      <div className="flex flex-col items-center text-center gap-2 group-hover:flex-row group-hover:items-center group-hover:text-left group-hover:gap-5 transition-all duration-500 ease-in-out relative z-10">
        {/* Icon */}
        <div className="text-4xl text-gray-500 transition-transform duration-500 group-hover:scale-110">
          {icon}
        </div>

        {/* Text */}
        <div>
          <h3 className="font-semibold text-lg text-gray-800 group-hover:transition-colors">
            {title}
          </h3>
          <p className="text-gray-500 text-sm mt-1 group-hover:text-gray-700 transition-colors">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
}
