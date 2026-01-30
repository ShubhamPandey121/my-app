'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/app/components/layout/Sidebar'
import ChatInterface from '@/app/components/chat/ChatInterface'
import PolicyGrid from '@/app/components/policy/PolicyGrid'
import { motion, AnimatePresence } from 'framer-motion'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [conversations, setConversations] = useState([])
  const [currentConversationId, setCurrentConversationId] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load conversations from localStorage
    const saved = localStorage.getItem('conversations')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setConversations(parsed)
      } catch (e) {
        console.error('Failed to parse conversations:', e)
      }
    }
  }, [])

  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem('conversations', JSON.stringify(conversations))
    }
  }, [conversations])

  const handleNewChat = () => {
    const newConversation = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setConversations(prev => [newConversation, ...prev])
    setCurrentConversationId(newConversation.id)
    setHasSearched(false)
  }

  const handleSearch = (query, files) => {
    setHasSearched(true)
    
    const conversation = conversations.find(c => c.id === currentConversationId)
    if (conversation) {
      const updatedConversation = {
        ...conversation,
        messages: [
          ...conversation.messages,
          {
            id: Date.now().toString(),
            type: 'user',
            content: query,
            files: files,
            timestamp: new Date().toISOString(),
          }
        ],
        title: query.slice(0, 50) + (query.length > 50 ? '...' : ''),
        updatedAt: new Date().toISOString(),
      }
      
      setConversations(prev => 
        prev.map(c => c.id === currentConversationId ? updatedConversation : c)
      )

      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: generateAIResponse(query),
          timestamp: new Date().toISOString(),
        }
        
        setConversations(prev => 
          prev.map(c => 
            c.id === currentConversationId 
              ? { ...c, messages: [...c.messages, aiResponse] }
              : c
          )
        )
      }, 1000)
    }
  }

  const handleDeleteConversation = (id) => {
    setConversations(prev => prev.filter(c => c.id !== id))
    if (currentConversationId === id) {
      setCurrentConversationId(null)
      setHasSearched(false)
    }
  }

  const handleSelectConversation = (id) => {
    setCurrentConversationId(id)
    const conversation = conversations.find(c => c.id === id)
    setHasSearched(conversation?.messages?.length > 0)
  }

  const currentConversation = conversations.find(c => c.id === currentConversationId)

  if (!mounted) {
    return null
  }

  return (
    <div className="flex h-screen overflow-hidden gradient-bg">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        currentConversationId={currentConversationId}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-linear-to-br from-primary-500/10 via-transparent to-transparent dark:from-primary-500/5 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-linear-to-tr from-primary-400/10 via-transparent to-transparent dark:from-primary-600/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            {!hasSearched ? (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex-1 flex flex-col"
              >
                <ChatInterface
                  onSearch={handleSearch}
                  hasSearched={false}
                  messages={[]}
                />
                <PolicyGrid />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 overflow-hidden"
              >
                <ChatInterface
                  onSearch={handleSearch}
                  hasSearched={true}
                  messages={currentConversation?.messages || []}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

function generateAIResponse(query) {
  return `Based on your query about "${query}", I've analyzed the relevant policies and their potential impacts. 

The policy simulation suggests the following key findings:

1. **Primary Effects**: Implementation would affect approximately 2.3 million beneficiaries in the first year, with direct impacts on education access and enrollment rates.

2. **Secondary Impacts**: The causal model predicts ripple effects including:
   - Increased student retention rates (projected +12-15%)
   - Reduced dropout trends in vulnerable populations
   - Potential stress on existing infrastructure

3. **Long-term Projections**: Over a 5-year period, the policy could lead to measurable improvements in equity metrics while requiring additional resource allocation.

4. **Risk Assessment**: Key risks include implementation challenges, funding sustainability, and unintended consequences on existing programs.

Would you like me to provide more detailed analysis on any specific aspect?`
}