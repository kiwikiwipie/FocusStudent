export default function About() {
  return (
    <div className="max-w-3xl mx-auto p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl my-12">
      <h1 className="text-3xl font-bold text-purple-950 mb-4">About FocusStudent</h1>
      <p className="text-gray-700 leading-relaxed mb-4">
        FocusStudent is an all-in-one productivity suite built specifically for students. We combine modern task management with ambient focus tools to keep you motivated and organized.
      </p>
      <h2 className="text-xl font-bold text-purple-900 mt-6 mb-2">Core Stack & Features</h2>
      <ul className="list-disc list-inside text-gray-700 space-y-1">
        <li>Customizable Pomodoro timer (25/5 and 50/10 intervals)</li>
        <li>Ambient background music and photo selection</li>
        <li>Task & Schedule management connected to Cloud Firestore</li>
        <li>Secure Firebase Authentication</li>
      </ul>
    </div>
  );
}