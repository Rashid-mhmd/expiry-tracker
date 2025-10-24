export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm py-6 px-6 flex justify-between items-center">
      <h1 className="font-bold text-lg text-black">The Tracker</h1>
      <div className="flex items-center space-x-2">
        <span className="text-black">Hi, Jacob</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="User"
          className="w-8 h-8 rounded-full"
        />
      </div>
    </nav>
  );  
}
