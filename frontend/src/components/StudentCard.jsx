import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, Code, Link as LinkIcon, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const StudentCard = ({ student }) => {
  const { name = 'Unknown', stats = {}, lastUpdated = new Date() } = student || {};
  const isError = stats?.status === 'Error';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      className="glass-card p-6 rounded-2xl relative overflow-hidden group"
    >
      {/* Status indicator */}
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-12 -mt-12 transform rotate-45 transition-colors duration-500 ${isError ? 'bg-danger/10' : 'bg-success/10'}`}></div>
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{name}</h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
            <Clock size={12} />
            <span>Last sync: {new Date(lastUpdated).toLocaleTimeString()}</span>
          </div>
        </div>
        {isError ? (
          <AlertCircle className="text-danger" size={20} />
        ) : (
          <CheckCircle className="text-success" size={20} />
        )}
      </div>

      <div className="space-y-4 relative z-10">
        {/* LeetCode Stat */}
        <div className="bg-white/5 rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/10 rounded-lg">
              <Code size={18} className="text-yellow-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">LeetCode</p>
              <p className="text-sm font-semibold">Solved</p>
            </div>
          </div>
          <motion.p 
            key={stats.leetcodeSolved}
            initial={{ scale: 1.5, color: '#eab308' }}
            animate={{ scale: 1, color: '#ffffff' }}
            className="text-2xl font-bold"
          >
            {stats.leetcodeSolved}
          </motion.p>
        </div>

        {/* YouTube Stat */}
        <div className="bg-white/5 rounded-xl p-3">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-500/10 rounded-lg">
              <Youtube size={18} className="text-red-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">YouTube</p>
              <p className="text-sm font-semibold truncate max-w-[150px]">{stats?.lastVideoTitle || 'N/A'}</p>
            </div>
          </div>
          <p className="text-[10px] text-gray-500 ml-10">Uploaded: {stats?.lastVideoDate || 'N/A'}</p>
        </div>

        {/* Social Link */}
        <div className="bg-white/5 rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <LinkIcon size={18} className="text-accent" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Latest Activity</p>
              <p className="text-sm font-semibold">{stats?.lastPostDate || 'No recent posts'}</p>
            </div>
          </div>
          <a 
            href={student?.linkedinUrl || '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1 hover:bg-white/10 rounded transition-colors"
          >
            <LinkIcon size={14} className="text-gray-400" />
          </a>
        </div>
      </div>

      {/* Progress Bar (Visual decorative) */}
      <div className="mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 5 }}
          className={`h-full ${isError ? 'bg-danger/50' : 'bg-accent/50'}`}
        />
      </div>
    </motion.div>
  );
};

export default StudentCard;
