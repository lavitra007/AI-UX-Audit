import { Upload } from 'lucide-react'

export default function UploadCard({ setAnalyzed }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
      <h2 className="text-2xl font-semibold mb-4">Analyze Website UX</h2>

      <input
        placeholder="Paste Website URL"
        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white mb-4"
      />

      <div className="border border-dashed border-white/20 rounded-2xl p-10 text-center mb-4">
        <Upload className="mx-auto mb-3" />
        <p>Upload Screenshot</p>
      </div>

      <button
        onClick={() => setAnalyzed(true)}
        className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 py-4 rounded-2xl font-semibold hover:scale-[1.02] transition"
      >
        Analyze UX
      </button>
    </div>
  )
}