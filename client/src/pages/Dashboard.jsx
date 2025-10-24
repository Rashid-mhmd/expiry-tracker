// import Navbar from "../components/Navbar.jsx";
// import Card from "../components/Card.jsx";
// import { useNavigate } from "react-router-dom";
// import InfoCard from "../components/InfoCard.jsx";
// import InventoryIcon from '@mui/icons-material/Inventory';
// import AddBoxIcon from '@mui/icons-material/AddBox';
// import AccessTimeIcon from '@mui/icons-material/AccessTime';
// import SettingsIcon from '@mui/icons-material/Settings';
// import AwarenessSection from "../components/AwarenessSection.jsx";
// import Footer from "../components/Footer.jsx";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const cards = [
//     { title: "Products", desc: "Check expiry dates", icon: <InventoryIcon />, link: "/products" },
//     { title: "Add Product", desc: "Add new product", icon: <AddBoxIcon />, link: "/add-product" },
//     { title: "Expiring Soon", desc: "View near-expiry products", icon: <AccessTimeIcon />, link: "/expiring-soon" },
//     { title: "Settings", desc: "App settings", icon: <SettingsIcon />, link: "/settings" },
//   ];

//   const infoCards = [
//     { title: "Total Products", value: 8, icon: "🛍️", color: "border-blue-200" },
//     { title: "Expiring Soon", value: 3, icon: "⏰", color: "border-red-200" },
//     { title: "Recent Notifications", value: 4, icon: "🔔", color: "border-green-200" },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />


//       <div className=" pt-20 max-w-5xl mx-auto mt-10 grid sm:grid-cols-3 gap-6">
//         {infoCards.map((item) => (
//           <InfoCard
//             key={item.title}
//             title={item.title}
//             value={item.value}
//             icon={item.icon}
//             color={item.color}
//           />
//         ))}
//       </div>


//       <div className="max-w-5xl mx-auto p-6">
//         <div className="grid md:grid-cols-2 gap-6 mt-8">
//           {cards.map((c) => (
//             <Card
//               key={c.title}
//               title={c.title}
//               desc={c.desc}
//               icon={c.icon}
//               onClick={() => navigate(c.link)}
//             />
//           ))}
//         </div>
//       </div>
//       <AwarenessSection />
//       <Footer />
//     </div>

//   );

// }


















// import Navbar from "../components/Navbar.jsx";
// import Card from "../components/Card.jsx";
// import { useNavigate } from "react-router-dom";
// import InfoCard from "../components/InfoCard.jsx";
// import InventoryIcon from '@mui/icons-material/Inventory';
// import AddBoxIcon from '@mui/icons-material/AddBox';
// import AccessTimeIcon from '@mui/icons-material/AccessTime';
// import SettingsIcon from '@mui/icons-material/Settings';
// import AwarenessSection from "../components/AwarenessSection.jsx";
// import Footer from "../components/Footer.jsx";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const cards = [
//     { title: "Products", desc: "Check expiry dates", icon: <InventoryIcon />, link: "/products" },
//     { title: "Add Product", desc: "Add new product", icon: <AddBoxIcon />, link: "/add-product" },
//     { title: "Expiring Soon", desc: "View near-expiry products", icon: <AccessTimeIcon />, link: "/expiring-soon" },
//     { title: "Settings", desc: "App settings", icon: <SettingsIcon />, link: "/settings" },
//   ];

//   const infoCards = [
//     { title: "Total Products", value: 8, icon: "🛍️", color: "border-blue-200" },
//     { title: "Expiring Soon", value: 3, icon: "⏰", color: "border-red-200" },
//     { title: "Recent Notifications", value: 4, icon: "🔔", color: "border-green-200" },
//   ];

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
//       {/* 🌊 Wavy background SVG */}
//       <svg
//         className="absolute top-0 left-0 w-full h-64"
//         viewBox="0 0 1440 320"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           fill="#cfe0ff"
//           fillOpacity="1"
//           d="M0,192L60,213.3C120,235,240,277,360,277.3C480,277,600,235,720,213.3C840,192,960,192,1080,197.3C1200,203,1320,213,1380,218.7L1440,224L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
//         ></path>
//       </svg>

//       {/* Dashboard Content */}
//       <div className="relative z-10">
//         <Navbar />

//         <div className="pt-20 max-w-5xl mx-auto mt-10 grid sm:grid-cols-3 gap-6">
//           {infoCards.map((item) => (
//             <InfoCard
//               key={item.title}
//               title={item.title}
//               value={item.value}
//               icon={item.icon}
//               color={item.color}
//             />
//           ))}
//         </div>

//         <div className="max-w-5xl mx-auto p-6">
//           <div className="grid md:grid-cols-2 gap-6 mt-8">
//             {cards.map((c) => (
//               <Card
//                 key={c.title}
//                 title={c.title}
//                 desc={c.desc}
//                 icon={c.icon}
//                 onClick={() => navigate(c.link)}
//               />
//             ))}
//           </div>
//         </div>

//         <AwarenessSection />
//         <Footer />
//       </div>
//     </div>
//   );
// }












import Navbar from "../components/Navbar.jsx";
import Card from "../components/Card.jsx";
import { useNavigate } from "react-router-dom";
import InfoCard from "../components/InfoCard.jsx";
import InventoryIcon from '@mui/icons-material/Inventory';
import AddBoxIcon from '@mui/icons-material/AddBox';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SettingsIcon from '@mui/icons-material/Settings';
import AwarenessSection from "../components/AwarenessSection.jsx";
import Footer from "../components/Footer.jsx";

export default function Dashboard() {
  const navigate = useNavigate();

  const cards = [
    { title: "Products", desc: "Check expiry dates", icon: <InventoryIcon />, link: "/products" },
    { title: "Add Product", desc: "Add new product", icon: <AddBoxIcon />, link: "/add-product" },
    { title: "Expiring Soon", desc: "View near-expiry products", icon: <AccessTimeIcon />, link: "/expiring-soon" },
    { title: "Settings", desc: "App settings", icon: <SettingsIcon />, link: "/settings" },
  ];

  const infoCards = [
    { title: "Total Products", value: 8, icon: "🛍️", color: "border-blue-200" },
    { title: "Expiring Soon", value: 3, icon: "⏰", color: "border-red-200" },
    { title: "Recent Notifications", value: 4, icon: "🔔", color: "border-green-200" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 🟦 Top Background Section */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-100 z-0"></div>

      {/* 🌊 Wavy Divider (center wave) */}
      <svg
        className="absolute top-1/2 left-0 w-full z-0"
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#f8fafc"  /* bottom color */
          d="M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,170.7C672,171,768,117,864,101.3C960,85,1056,107,1152,117.3C1248,128,1344,128,1392,128L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>

      {/* 🩵 Bottom Background */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white z-0"></div>

      {/* Main Dashboard Content */}
      <div className="relative z-10">
        <Navbar />

        <div className="pt-20 max-w-5xl mx-auto mt-10 grid sm:grid-cols-3 gap-6">
          {infoCards.map((item) => (
            <InfoCard
              key={item.title}
              title={item.title}
              value={item.value}
              icon={item.icon}
              color={item.color}
            />
          ))}
        </div>

        <div className="max-w-5xl mx-auto p-6">
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {cards.map((c) => (
              <Card
                key={c.title}
                title={c.title}
                desc={c.desc}
                icon={c.icon}
                onClick={() => navigate(c.link)}
              />
            ))}
          </div>
        </div>

        <AwarenessSection />
        <Footer />
      </div>
    </div>
  );
}
