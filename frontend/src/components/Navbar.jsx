export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-8 py-6 border-b border-white/10">
      <h1 className="text-2xl font-bold">AI UX Studio</h1>

      <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:scale-105 transition">
        Export Report
      </button>
    </div>
  )
}