const cards = [
  {
    title: 'UX Score',
    value: '88%',
  },
  {
    title: 'Accessibility',
    value: '79%',
  },
  {
    title: 'Visual Hierarchy',
    value: '92%',
  },
  {
    title: 'Consistency',
    value: '85%',
  },
]

export default function ScoreCards() {
  return (
    <div className="grid grid-cols-2 gap-5 mt-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white/5 border border-white/10 rounded-3xl p-6"
        >
          <p className="text-white/60 mb-2">{card.title}</p>
          <h2 className="text-4xl font-bold">{card.value}</h2>
        </div>
      ))}
    </div>
  )
}