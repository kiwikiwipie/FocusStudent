import { useState, useEffect, useRef } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, query, where, onSnapshot } from 'firebase/firestore';

const BACKGROUNDS = [
  { name: 'Cozy Library', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Calm Nature', url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Rainy Window', url: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1200&q=80' }
];

const AUDIO_TRACKS = [
  { name: 'Lo-Fi Chill', url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3' },
  { name: 'Gentle Rain', url: 'https://cdn.pixabay.com/download/audio/2021/09/06/audio_8c8728a213.mp3' }
];

export default function Service({ user }) {
  const [activeTab, setActiveTab] = useState('tasks'); // 'tasks' or 'pomodoro'

  // Firestore Tasks State
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Study');
  const [dueDate, setDueDate] = useState('');

  // Pomodoro State
  const [mode, setMode] = useState('25/5');
  const [isBreak, setIsBreak] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [bgImage, setBgImage] = useState(BACKGROUNDS[0].url);
  const [bgm, setBgm] = useState(AUDIO_TRACKS[0].url);
  const [volume, setVolume] = useState(0.5);

  const audioRef = useRef(new Audio(bgm));

  // Fetch real-time tasks from Firestore
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'tasks'), where('userId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(taskList);
    });
    return () => unsubscribe();
  }, [user]);

  // Task Actions
  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return;
    await addDoc(collection(db, 'tasks'), {
      userId: user.uid,
      title,
      category,
      dueDate,
      completed: false,
      createdAt: new Date()
    });
    setTitle('');
    setDueDate('');
  };

  const toggleComplete = async (id, status) => {
    await updateDoc(doc(db, 'tasks', id), { completed: !status });
  };

  const deleteTask = async (id) => {
    await deleteDoc(doc(db, 'tasks', id));
  };

  // Timer Logic
  useEffect(() => {
    let timer = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      const nextBreak = !isBreak;
      setIsBreak(nextBreak);
      setTimeLeft(mode === '25/5' ? (nextBreak ? 5 * 60 : 25 * 60) : (nextBreak ? 10 * 60 : 50 * 60));
      setIsRunning(false);
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, isBreak, mode]);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setIsBreak(false);
    setIsRunning(false);
    setTimeLeft(newMode === '25/5' ? 25 * 60 : 50 * 60);
  };

  // Audio Logic
  useEffect(() => {
    audioRef.current.src = bgm;
    audioRef.current.loop = true;
    audioRef.current.volume = volume;
    if (isRunning) audioRef.current.play().catch(() => {});
    else audioRef.current.pause();

    return () => audioRef.current.pause();
  }, [bgm, isRunning]);

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioRef.current.volume = val;
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold text-purple-950">Student Services</h1>

        {/* Tab Navigation Switches */}
        <div className="flex bg-purple-200 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('tasks')}
            className={`px-5 py-2 rounded-lg font-bold transition ${
              activeTab === 'tasks' ? 'bg-purple-900 text-white shadow' : 'text-purple-900 hover:text-purple-950'
            }`}
          >
             Tasks Overview
          </button>
          <button
            onClick={() => setActiveTab('pomodoro')}
            className={`px-5 py-2 rounded-lg font-bold transition ${
              activeTab === 'pomodoro' ? 'bg-purple-900 text-white shadow' : 'text-purple-900 hover:text-purple-950'
            }`}
          >
             Pomodoro Focus Mode
          </button>
        </div>
      </div>

      {/* TAB 1: Tasks View */}
      {activeTab === 'tasks' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/80 backdrop-blur p-4 rounded-xl shadow font-semibold">
              <p className="text-gray-600">Total Tasks</p>
              <p className="text-3xl font-bold text-purple-900">{tasks.length}</p>
            </div>
            <div className="bg-white/80 backdrop-blur p-4 rounded-xl shadow font-semibold">
              <p className="text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-green-600">{completedCount}</p>
            </div>
            <div className="bg-white/80 backdrop-blur p-4 rounded-xl shadow font-semibold">
              <p className="text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-amber-600">{tasks.length - completedCount}</p>
            </div>
          </div>

          <form onSubmit={addTask} className="bg-white/90 backdrop-blur p-6 rounded-xl shadow-lg mb-8 flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="New Task Title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 p-3 border border-purple-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-600 text-gray-900"
              required
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="p-3 border border-purple-300 rounded-lg outline-none text-gray-900"
            >
              <option value="Study">Study</option>
              <option value="Assignment">Assignment</option>
              <option value="Exam Prep">Exam Prep</option>
              <option value="Personal">Personal</option>
            </select>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="p-3 border border-purple-300 rounded-lg outline-none text-gray-900"
            />
            <button type="submit" className="bg-purple-900 hover:bg-purple-800 text-white font-bold px-6 py-3 rounded-lg transition">
              Add Task
            </button>
          </form>

          <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-purple-950 mb-4">Your Study Schedule & Tasks</h2>
            {tasks.length === 0 ? (
              <p className="text-gray-600 text-center py-4">No tasks found. Add one above to get started!</p>
            ) : (
              <ul className="space-y-3">
                {tasks.map((task) => (
                  <li key={task.id} className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-100">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleComplete(task.id, task.completed)}
                        className="w-5 h-5 accent-purple-600 cursor-pointer"
                      />
                      <div className={task.completed ? 'line-through text-gray-400' : 'text-gray-800 font-medium'}>
                        <p className="font-semibold">{task.title}</p>
                        <span className="text-xs bg-purple-200 text-purple-800 px-2 py-0.5 rounded-full mr-2">
                          {task.category}
                        </span>
                        {task.dueDate && <span className="text-xs text-gray-500">Due: {task.dueDate}</span>}
                      </div>
                    </div>
                    <button onClick={() => deleteTask(task.id)} className="text-red-500 hover:text-red-700 font-semibold text-sm">
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Pomodoro View */}
      {activeTab === 'pomodoro' && (
        <div 
          className="bg-cover bg-center rounded-2xl p-6 transition-all duration-500 flex flex-col md:flex-row items-center justify-center gap-8 text-white min-h-[550px]"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bgImage})` }}
        >
          {/* Timer Card */}
          <div className="bg-black/60 backdrop-blur-md p-8 rounded-2xl max-w-lg w-full text-center shadow-2xl border border-white/20">
            <h2 className="text-3xl font-bold mb-2">{isBreak ? ' Break Time' : ' Focus Mode'}</h2>
            <p className="text-gray-300 mb-4">{mode} Mode selected</p>

            <div className="text-6xl font-mono font-bold my-6 tracking-wider">{formatTime(timeLeft)}</div>

            <div className="flex justify-center space-x-4 mb-6">
              <button 
                onClick={() => setIsRunning(!isRunning)}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-2 rounded-xl transition"
              >
                {isRunning ? 'Pause' : 'Start'}
              </button>
              <button 
                onClick={() => {
                  setIsRunning(false);
                  setTimeLeft(mode === '25/5' ? (isBreak ? 5 * 60 : 25 * 60) : (isBreak ? 10 * 60 : 50 * 60));
                }}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold px-6 py-2 rounded-xl transition"
              >
                Reset
              </button>
            </div>

            <div className="flex justify-center space-x-3 mb-6">
              <button 
                onClick={() => handleModeChange('25/5')}
                className={`px-4 py-2 rounded-lg font-semibold ${mode === '25/5' ? 'bg-white text-purple-900' : 'bg-gray-700/50'}`}
              >
                25m / 5m
              </button>
              <button 
                onClick={() => handleModeChange('50/10')}
                className={`px-4 py-2 rounded-lg font-semibold ${mode === '50/10' ? 'bg-white text-purple-900' : 'bg-gray-700/50'}`}
              >
                50m / 10m
              </button>
            </div>

            <div className="border-t border-gray-600 pt-4 text-left space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Background Image:</label>
                <select 
                  className="w-full bg-gray-800 text-white p-2 rounded-lg border border-gray-600"
                  value={bgImage} 
                  onChange={(e) => setBgImage(e.target.value)}
                >
                  {BACKGROUNDS.map((bg, index) => (
                    <option key={index} value={bg.url}>{bg.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Background Music:</label>
                <select 
                  className="w-full bg-gray-800 text-white p-2 rounded-lg border border-gray-600"
                  value={bgm} 
                  onChange={(e) => setBgm(e.target.value)}
                >
                  {AUDIO_TRACKS.map((track, index) => (
                    <option key={index} value={track.url}>{track.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Music Volume:</label>
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={volume} 
                  onChange={handleVolumeChange} 
                  className="w-full accent-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Quick Task Panel inside Pomodoro */}
          <div className="bg-black/60 backdrop-blur-md p-6 rounded-2xl w-full md:w-80 h-[500px] shadow-2xl border border-white/20 flex flex-col">
            <h3 className="text-xl font-bold mb-4 text-purple-300 flex items-center justify-between">
              <span> Quick Tasks</span>
              <span className="text-xs bg-purple-900 px-2 py-1 rounded-full text-white font-normal">
                {tasks.filter(t => !t.completed).length} pending
              </span>
            </h3>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {tasks.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-8">No tasks added yet. Switch to Tasks tab to create one!</p>
              ) : (
                tasks.map((task) => (
                  <div 
                    key={task.id} 
                    className="bg-gray-800/80 p-3 rounded-lg border border-gray-700 flex items-start space-x-3 hover:border-purple-500 transition"
                  >
                    <input 
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleComplete(task.id, task.completed)}
                      className="w-4 h-4 mt-1 accent-purple-500 cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] bg-purple-900/80 text-purple-200 px-2 py-0.5 rounded">
                          {task.category}
                        </span>
                        {task.dueDate && (
                          <span className="text-[10px] text-gray-400">
                            {task.dueDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}