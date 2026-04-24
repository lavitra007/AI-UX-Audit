import { useState } from 'react'
import axios from 'axios'
import ImageUploader from '../components/ImageUploader'

export default function Dashboard() {
  const [image, setImage] = useState(null)
  const [score, setScore] = useState(null)

  const runAudit = async () => {
    const generatedScore = Math.floor(Math.random() * 20) + 80

    setScore(generatedScore)

    await axios.post('http://localhost:5000/api/audit/save', {
      website: 'Uploaded Screenshot',
      score: generatedScore,
    })
  }

  return (
    <div className="min-h-screen bg-[#07070a] text-white flex">
      <div className="w-72 border-r border-white/10 p-8 bg-black/20 backdrop-blur-xl">
        <h1 className="text-3xl font-bold mb-10">UXIntel</h1>

        <div className="space-y-5 text-white/60">
          <p className="hover:text-white transition">Dashboard</p>
          <p className="hover:text-white transition">Audit History</p>
          <p className="hover:text-white transition">Reports</p>
          <p className="hover:text-white transition">Settings</p>
        </div>
      </div>

      <div className="flex-1 p-10 overflow-auto">
        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-3">AI UX Analysis</h1>
          <p className="text-white/50">
            Upload screenshots and generate premium UX scoring.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <ImageUploader image={image} setImage={setImage} />

            <button
              onClick={runAudit}
              className="mt-6 w-full bg-gradient-to-r from-purple-500 to-cyan-500 py-4 rounded-2xl text-lg font-semibold hover:scale-[1.02] transition"
            >
              Run UX Audit
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-white/5 rounded-3xl border border-white/10 p-8">
              <p className="text-white/50 mb-2">Current Score</p>

              <h1 className="text-7xl font-bold">
                {score ? `${score}%` : '--'}
              </h1>
            </div>

            <div className="bg-white/5 rounded-3xl border border-white/10 p-8">
              <h2 className="text-2xl font-semibold mb-4">AI Suggestions</h2>

              <div className="space-y-4 text-white/70">
                <div className="bg-black/20 p-4 rounded-2xl">
                  Improve spacing between CTA sections
                </div>

                <div className="bg-black/20 p-4 rounded-2xl">
                  Increase button contrast for accessibility
                </div>

                <div className="bg-black/20 p-4 rounded-2xl">
                  Reduce dense typography clustering
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}