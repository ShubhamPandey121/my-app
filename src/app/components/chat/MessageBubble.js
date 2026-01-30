'use client'

import { motion } from 'framer-motion'
import { User, Sparkles, FileText } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function MessageBubble({ message, index }) {
  const isUser = message.type === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="shrink-0">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
            style={{
              background: 'linear-gradient(to bottom right, hsl(var(--primary)), hsl(142.1 76.2% 26.3%))',
              boxShadow: '0 4px 20px hsl(var(--primary) / 0.25)'
            }}
          >
            <Sparkles className="w-5 h-5 text-white" />
          </div>
        </div>
      )}

      <div className={`flex-1 max-w-3xl ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`
            px-6 py-4 rounded-2xl
            ${isUser
              ? 'text-white ml-12'
              : 'bg-gray-100 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100'
            }
          `}
          style={isUser ? {
            backgroundColor: 'hsl(var(--primary))'
          } : {}}
        >
          {/* Files */}
          {message.files && message.files.length > 0 && (
            <div className="mb-3 space-y-2">
              {message.files.map((file, idx) => (
                <div
                  key={idx}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg
                    ${isUser 
                      ? 'bg-white/10' 
                      : 'bg-white dark:bg-gray-700/50'
                    }
                  `}
                >
                  <FileText size={16} />
                  <span className="text-sm font-medium">{file.name}</span>
                </div>
              ))}
            </div>
          )}

          {/* Content */}
          {isUser ? (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p className="mb-4 last:mb-0 leading-relaxed">{children}</p>,
                  ul: ({ children }) => <ul className="mb-4 space-y-2 list-disc list-inside">{children}</ul>,
                  ol: ({ children }) => <ol className="mb-4 space-y-2 list-decimal list-inside">{children}</ol>,
                  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                  strong: ({ children }) => (
                    <strong 
                      className="font-semibold"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      {children}
                    </strong>
                  ),
                  code: ({ children }) => (
                    <code className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 text-sm font-mono">
                      {children}
                    </code>
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}

          {/* Timestamp */}
          <p className={`text-xs mt-2 ${isUser ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
      </div>

      {isUser && (
        <div className="shrink-0">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(to bottom right, #4b5563, #374151)'
            }}
          >
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      )}
    </motion.div>
  )
}