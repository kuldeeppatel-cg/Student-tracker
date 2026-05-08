import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Zap, RefreshCw, Plus, Search } from 'lucide-react';
import StudentCard from './StudentCard';

const SOCKET_URL = 'http://localhost:5000';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const socket = io(SOCKET_URL);

    socket.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to server');
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from server');
    });

    socket.on('initialData', (data) => {
      setStudents(Array.isArray(data) ? data : []);
    });

    socket.on('studentUpdate', (updatedStudent) => {
      if (!updatedStudent || !updatedStudent._id) return;
      setStudents((prev) => {
        const index = prev.findIndex((s) => s._id === updatedStudent._id);
        if (index !== -1) {
          const newStudents = [...prev];
          newStudents[index] = updatedStudent;
          return newStudents;
        }
        return [...prev, updatedStudent];
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await fetch(`${SOCKET_URL}/api/scrape-now`);
      // The update will come through sockets
      setTimeout(() => setIsRefreshing(false), 2000);
    } catch (err) {
      console.error(err);
      setIsRefreshing(false);
    }
  };

  const filteredStudents = (students || []).filter(s => 
    s?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-dark p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
              STUDENT TRACKER
            </h1>
            {isConnected && (
              <div className="flex items-center gap-2 px-3 py-1 bg-success/10 border border-success/20 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
                </span>
                <span className="text-[10px] font-bold text-success uppercase tracking-widest">Live</span>
              </div>
            )}
          </div>
          <p className="text-gray-500 font-medium">Real-time performance monitoring engine</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`${isRefreshing ? 'animate-spin' : ''}`} size={20} />
          </button>
          <button className="p-3 bg-accent hover:bg-accent/80 text-white rounded-xl transition-all active:scale-95">
            <Plus size={20} />
          </button>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-accent/10 rounded-2xl">
            <Users className="text-accent" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Total Students</p>
            <p className="text-2xl font-bold">{students.length}</p>
          </div>
        </div>
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-success/10 rounded-2xl">
            <Zap className="text-success" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Total Solved</p>
            <p className="text-2xl font-bold">
              {(students || []).reduce((acc, curr) => acc + (curr.stats?.leetcodeSolved || 0), 0)}
            </p>
          </div>
        </div>
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-yellow-500/10 rounded-2xl">
            <RefreshCw className="text-yellow-500" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400">System Status</p>
            <p className="text-2xl font-bold">Optimal</p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode='popLayout'>
            {filteredStudents.map((student) => (
              <StudentCard key={student._id} student={student} />
            ))}
          </AnimatePresence>
        </div>
        
        {filteredStudents.length === 0 && (
          <div className="text-center py-24">
            <p className="text-gray-500 text-lg">No students found matching your criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
