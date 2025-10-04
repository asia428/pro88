import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-900 text-white">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-black/30 backdrop-blur-md">
        <h1 className="text-2xl font-extrabold">TechNova</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <Link href="/" className="hover:text-purple-300 transition">Home</Link>
          <Link href="/services" className="hover:text-purple-300 transition">Services</Link>
          <Link href="/about" className="hover:text-purple-300 transition">About</Link>
          <Link href="/contact" className="hover:text-purple-300 transition">Contact</Link>
        </nav>
        <button className="px-4 py-2 bg-purple-600 rounded-lg font-semibold hover:bg-purple-500 transition">
          Get Started
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-20 md:py-32">
        
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Empowering <span className="text-purple-400">Innovation</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-lg">
            TechNova helps startups and enterprises build futuristic solutions 
            with cutting-edge technology and modern design.
          </p>
          <div className="space-x-4">
            <button className="px-6 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-500 transition">
              Get Started
            </button>
            <button className="px-6 py-3 border border-purple-400 text-purple-300 font-bold rounded-lg hover:bg-purple-400 hover:text-white transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1535223289827-42f1e9919769"
            alt="Tech Startup"
            className="w-96 h-96 object-cover rounded-xl shadow-lg shadow-purple-500/50"
          />
        </div>
      </section>
    </div>
  );
}
