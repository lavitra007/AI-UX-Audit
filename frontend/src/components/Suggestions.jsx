const suggestions = [
  'Increase CTA contrast',
  'Improve mobile spacing',
  'Reduce visual clutter',
  'Increase button hierarchy',
]

export default function Suggestions() {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mt-8">
      <h2 className="text-2xl font-semibold mb-5">UX Suggestions</h2>

      <div className="space-y-4">
        {suggestions.map((item) => (
          <div
            key={item}
            className="bg-black/30 p-4 rounded-2xl border border-white/10"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}