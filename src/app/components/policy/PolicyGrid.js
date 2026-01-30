'use client'

import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp, Users, Shield, Zap } from 'lucide-react'
import Link from 'next/link'

const FAKE_POLICIES = [
  {
    id: 1,
    title: 'National Education Reform 2026',
    description: 'Comprehensive framework for modernizing education infrastructure and curriculum across all levels',
    category: 'Education',
    date: '2026-01-15',
    impact: 'High',
    icon: '🎓',
    stats: {
      affected: '45M students',
      budget: '₹2.5 Lakh Cr',
      duration: '5 years'
    }
  },
  {
    id: 2,
    title: 'Ayushman Bharat 2.0',
    description: 'Extended healthcare coverage with focus on preventive care and digital health records',
    category: 'Healthcare',
    date: '2025-12-20',
    impact: 'Critical',
    icon: '🏥',
    stats: {
      affected: '120M families',
      budget: '₹3.8 Lakh Cr',
      duration: '10 years'
    }
  },
  {
    id: 3,
    title: 'Green Energy Transition Policy',
    description: 'Accelerated shift to renewable energy sources with subsidy programs for solar adoption',
    category: 'Environment',
    date: '2026-01-10',
    impact: 'High',
    icon: '🌱',
    stats: {
      affected: 'All sectors',
      budget: '₹5.2 Lakh Cr',
      duration: '15 years'
    }
  },
  {
    id: 4,
    title: 'Digital India Payment Framework',
    description: 'Enhanced UPI infrastructure and financial inclusion for rural populations',
    category: 'Technology',
    date: '2025-11-30',
    impact: 'Medium',
    icon: '💳',
    stats: {
      affected: '85M users',
      budget: '₹45K Cr',
      duration: '3 years'
    }
  },
  {
    id: 5,
    title: 'Skill India Mission 3.0',
    description: 'Advanced vocational training aligned with Industry 4.0 requirements',
    category: 'Employment',
    date: '2026-01-05',
    impact: 'High',
    icon: '🔧',
    stats: {
      affected: '30M youth',
      budget: '₹1.2 Lakh Cr',
      duration: '7 years'
    }
  },
  {
    id: 6,
    title: 'Smart City Infrastructure Expansion',
    description: 'Urban development with focus on sustainability and citizen services',
    category: 'Urban Development',
    date: '2025-12-15',
    impact: 'Medium',
    icon: '🏙️',
    stats: {
      affected: '100 cities',
      budget: '₹4.5 Lakh Cr',
      duration: '8 years'
    }
  },
]

const getImpactColor = (impact) => {
  switch (impact) {
    case 'Critical':
      return 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/30'
    case 'High':
      return 'text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/30'
    case 'Medium':
      return 'text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 border-yellow-500/30'
    default:
      return 'text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/30'
  }
}

export default function PolicyGrid() {
  return (
    <div className="px-4 pb-8 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-display font-bold">Recent Policies & Schemes</h2>
          <Link 
            href="/policies"
            className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium flex items-center gap-1 group"
          >
            View All
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          Latest government initiatives and policy updates
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FAKE_POLICIES.map((policy, index) => (
          <motion.div
            key={policy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ y: -4 }}
            className="group"
          >
            <Link href={`/policy/${policy.id}`}>
              <div className="h-full p-5 rounded-2xl glass-effect border border-gray-200/50 dark:border-gray-800/50 hover:border-primary-500/50 transition-all cursor-pointer">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{policy.icon}</span>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${getImpactColor(policy.impact)}`}>
                    {policy.impact} Impact
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                  {policy.title}
                </h3>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {policy.description}
                </p>

                {/* Stats */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs">
                    <Users size={14} className="text-primary-500" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {policy.stats.affected}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <TrendingUp size={14} className="text-primary-500" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      Budget: {policy.stats.budget}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Zap size={14} className="text-primary-500" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {policy.stats.duration}
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(policy.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400">
                    {policy.category}
                  </span>
                </div>

                {/* Hover Arrow */}
                <div className="mt-4 flex items-center gap-2 text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">View Details</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}