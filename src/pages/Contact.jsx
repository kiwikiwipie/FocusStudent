export default function Contact() {
  return (
    <div className="max-w-md mx-auto my-12 p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl">
      <h1 className="text-2xl font-bold text-purple-950 mb-4 text-center">Contact Us</h1>
      <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
          <input type="text" required className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-600" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
          <input type="email" required className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-600" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
          <textarea rows="4" required className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-600"></textarea>
        </div>
        <button type="submit" className="w-full bg-purple-900 text-white font-bold py-3 rounded-lg hover:bg-purple-800">
          Send Message
        </button>
      </form>
    </div>
  );
}