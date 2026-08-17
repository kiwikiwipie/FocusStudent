export default function Tips() {
  const tipsList = [
    { title: 'The Pomodoro Technique', desc: 'Study for 25 or 50 minutes uninterrupted, then take a short 5-10 minute break to keep your mind fresh.' },
    { title: 'Active Recall', desc: 'Test yourself instead of passively re-reading notes. Use flashcards or summarize concepts from memory.' },
    { title: 'Spaced Repetition', desc: 'Review material across expanding intervals to lock facts into long-term memory.' },
    { title: 'Eliminate Digital Friction', desc: 'Choose relaxing BGM and minimalist backgrounds to reduce screen clutter and distractions.' }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-purple-950 mb-6">Productivity Tips</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tipsList.map((tip, idx) => (
          <div key={idx} className="bg-white/90 backdrop-blur p-6 rounded-xl shadow-md border-l-4 border-purple-800">
            <h3 className="text-xl font-bold text-purple-900 mb-2">{tip.title}</h3>
            <p className="text-gray-700">{tip.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}