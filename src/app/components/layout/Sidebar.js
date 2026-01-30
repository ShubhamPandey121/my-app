'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageSquare, 
  Plus, 
  Trash2, 
  Sun, 
  Moon, 
  Menu,
  X,
  History,
  Settings,
  Sparkles
} from 'lucide-react'
import { useTheme } from '@/app/components/providers/ThemeProvider'
import { formatDistanceToNow } from 'date-fns'

export default function Sidebar({
  conversations,
  currentConversationId,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
}) {
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <>
      {/* Always Visible Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg glass-effect hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 w-80 h-screen z-40 flex flex-col glass-effect border-r border-white/20 dark:border-white/10 overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/20 dark:border-white/10">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-4 mt-12"
              >
                <div className="relative">
                  <Sparkles className="w-8 h-8" style={{ color: 'hsl(var(--primary))' }} />
                  <motion.div
                    className="absolute inset-0 rounded-full blur-xl"
                    style={{ backgroundColor: 'hsl(var(--primary) / 0.2)' }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
                <div>
                  <h1 className="text-xl font-display font-bold gradient-text">
                    Policy AI
                  </h1>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Intelligent Analysis
                  </p>
                </div>
              </motion.div>

              {/* New Chat Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onNewChat()
                  setIsOpen(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white transition-colors shadow-lg"
                style={{ 
                  backgroundColor: 'hsl(var(--primary))',
                  boxShadow: '0 4px 20px hsl(var(--primary) / 0.25)'
                }}
              >
                <Plus size={20} />
                <span className="font-medium">New Chat</span>
              </motion.button>
            </div>

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto scrollbar-hide p-3">
              <div className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                <History size={14} />
                Recent Chats
              </div>

              <div className="space-y-1">
                <AnimatePresence>
                  {conversations.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-12 px-4"
                    >
                      <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-400 dark:text-gray-600" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        No conversations yet
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        Start a new chat to begin
                      </p>
                    </motion.div>
                  ) : (
                    conversations.map((conv, index) => (
                      <motion.div
                        key={conv.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.05 }}
                        onMouseEnter={() => setHoveredId(conv.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => {
                          onSelectConversation(conv.id)
                          setIsOpen(false)
                        }}
                        className={`
                          relative group flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer
                          transition-all duration-200
                          ${currentConversationId === conv.id
                            ? 'border'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-800/50'
                          }
                        `}
                        style={currentConversationId === conv.id ? {
                          backgroundColor: 'hsl(var(--primary) / 0.1)',
                          borderColor: 'hsl(var(--primary) / 0.3)'
                        } : {}}
                      >
                        <MessageSquare 
                          size={16} 
                          className={currentConversationId === conv.id ? '' : 'text-gray-400'}
                          style={currentConversationId === conv.id ? { color: 'hsl(var(--primary))' } : {}}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {conv.title}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {formatDistanceToNow(new Date(conv.updatedAt), { addSuffix: true })}
                          </p>
                        </div>

                        {/* Delete Button */}
                        <AnimatePresence>
                          {hoveredId === conv.id && (
                            <motion.button
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              onClick={(e) => {
                                e.stopPropagation()
                                onDeleteConversation(conv.id)
                              }}
                              className="p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={14} />
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/20 dark:border-white/10 space-y-2">
              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun size={18} className="text-yellow-500" />
                    <span className="text-sm font-medium">Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon size={18} className="text-indigo-500" />
                    <span className="text-sm font-medium">Dark Mode</span>
                  </>
                )}
              </motion.button>

              {/* Settings */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors"
              >
                <Settings size={18} className="text-gray-600 dark:text-gray-400" />
                <span className="text-sm font-medium">Settings</span>
              </motion.button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}