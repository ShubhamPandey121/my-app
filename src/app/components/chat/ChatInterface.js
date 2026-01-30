'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Paperclip, 
  Sparkles,
  FileText,
  X,
  Loader2
} from 'lucide-react'
import MessageBubble from './MessageBubble'

export default function ChatInterface({ onSearch, hasSearched, messages = [] }) {
  const [query, setQuery] = useState('')
  const [files, setFiles] = useState([])
  const [isDragging, setIsDragging] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const fileInputRef = useRef(null)
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [query])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim() && files.length === 0) return

    setIsLoading(true)
    onSearch(query, files)
    
    setTimeout(() => {
      setQuery('')
      setFiles([])
      setIsLoading(false)
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }, 500)
  }

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files)
    const validFiles = selectedFiles.filter(file => 
      file.type === 'application/pdf' || file.type === 'text/plain'
    )
    setFiles(prev => [...prev, ...validFiles])
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    const validFiles = droppedFiles.filter(file => 
      file.type === 'application/pdf' || file.type === 'text/plain'
    )
    setFiles(prev => [...prev, ...validFiles])
  }

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Messages Area */}
      {hasSearched && (
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          <AnimatePresence>
            {messages.map((message, index) => (
              <MessageBubble key={message.id} message={message} index={index} />
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-gray-100 dark:bg-gray-800/50 max-w-2xl"
            >
              <Loader2 className="w-5 h-5 animate-spin" style={{ color: 'hsl(var(--primary))' }} />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Analyzing policy impacts...
              </span>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Welcome Screen */}
      {!hasSearched && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col items-center justify-center px-4 pb-32"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="relative mb-8"
          >
            <Sparkles className="w-20 h-20" style={{ color: 'hsl(var(--primary))' }} />
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{ backgroundColor: 'hsl(var(--primary) / 0.2)' }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-display font-bold text-center mb-4 gradient-text"
          >
            Policy Impact Simulator
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-600 dark:text-gray-400 text-center max-w-2xl mb-12"
          >
            Analyze policies using AI-powered causal modeling to predict secondary and long-term impacts before implementation
          </motion.p>

          {/* Example Prompts */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full"
          >
            {[
              {
                title: 'Education Policy',
                prompt: 'Analyze the impact of free higher education on employment rates',
                icon: '🎓'
              },
              {
                title: 'Healthcare Reform',
                prompt: 'Simulate universal healthcare implementation effects',
                icon: '🏥'
              },
              {
                title: 'Economic Policy',
                prompt: 'Predict outcomes of minimum wage increase',
                icon: '💰'
              },
              {
                title: 'Environmental',
                prompt: 'Model carbon tax impact on industries',
                icon: '🌱'
              }
            ].map((example, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setQuery(example.prompt)}
                className="p-4 rounded-xl glass-effect border border-gray-200/50 dark:border-gray-800/50 text-left transition-all group"
                style={{
                  '--hover-border': 'hsl(var(--primary) / 0.5)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'hsl(var(--primary) / 0.5)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = ''
                }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{example.icon}</span>
                  <div>
                    <h3 className="font-medium mb-1 transition-colors group-hover:text-[hsl(var(--primary))]">
                      {example.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {example.prompt}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      )}

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200/50 dark:border-gray-800/50 glass-effect">
        <div className="max-w-4xl mx-auto">
          {/* File Attachments */}
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 flex flex-wrap gap-2"
              >
                {files.map((file, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border"
                    style={{
                      backgroundColor: 'hsl(var(--primary) / 0.1)',
                      borderColor: 'hsl(var(--primary) / 0.3)'
                    }}
                  >
                    <FileText size={16} style={{ color: 'hsl(var(--primary))' }} />
                    <span className="text-sm font-medium">{file.name}</span>
                    <button
                      onClick={() => removeFile(index)}
                      className="p-1 hover:bg-red-500/10 rounded transition-colors"
                    >
                      <X size={14} className="text-red-500" />
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit}>
            <div
              className={`
                relative rounded-2xl transition-all duration-300 border
                ${isDragging 
                  ? 'border-2 border-dashed' 
                  : 'bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
                }
              `}
              style={isDragging ? {
                backgroundColor: 'hsl(var(--primary) / 0.1)',
                borderColor: 'hsl(var(--primary))'
              } : {}}
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              <textarea
                ref={textareaRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmit(e)
                  }
                }}
                placeholder={isDragging ? 'Drop files here...' : 'Ask about policy impacts, upload documents for analysis...'}
                className="w-full px-6 py-4 pr-24 bg-transparent resize-none outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 max-h-32 scrollbar-hide"
                rows={1}
                disabled={hasSearched}
              />

              <div className="absolute right-2 bottom-2 flex items-center gap-2">
                {!hasSearched && (
                  <>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.txt"
                      multiple
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => fileInputRef.current?.click()}
                      className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <Paperclip size={20} className="text-gray-600 dark:text-gray-400" />
                    </motion.button>

                    <motion.button
                      type="submit"
                      disabled={!query.trim() && files.length === 0}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2.5 rounded-xl text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg"
                      style={{
                        backgroundColor: 'hsl(var(--primary))',
                        boxShadow: '0 4px 20px hsl(var(--primary) / 0.25)'
                      }}
                    >
                      <Send size={20} />
                    </motion.button>
                  </>
                )}
              </div>
            </div>
          </form>

          <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-3">
            AI-powered policy simulation • Upload PDFs or text files for analysis
          </p>
        </div>
      </div>
    </div>
  )
}