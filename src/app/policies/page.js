'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  TrendingUp, 
  Target,
  AlertCircle,
  CheckCircle,
  Clock,
  Building,
  FileText,
  BarChart3
} from 'lucide-react'

const POLICY_DETAILS = {
  1: {
    id: 1,
    title: 'National Education Reform 2026',
    subtitle: 'Comprehensive framework for modernizing education infrastructure',
    description: 'A transformative initiative aimed at revolutionizing the education system through technology integration, curriculum updates, and infrastructure development. This policy focuses on bridging the urban-rural divide in educational quality and access.',
    category: 'Education',
    date: '2026-01-15',
    status: 'Active',
    icon: '🎓',
    ministry: 'Ministry of Education',
    budget: '₹2.5 Lakh Crore',
    duration: '5 years (2026-2031)',
    beneficiaries: '45 Million students',
    
    objectives: [
      'Modernize educational infrastructure in 50,000 schools',
      'Implement digital learning platforms nationwide',
      'Reduce dropout rates by 30% in rural areas',
      'Train 2 million teachers in modern pedagogy',
      'Establish 500 new skill development centers'
    ],
    
    keyFeatures: [
      {
        title: 'Smart Classrooms',
        description: 'Installation of interactive digital boards and high-speed internet in all government schools',
        impact: 'Enhances learning experience for 30M students'
      },
      {
        title: 'Teacher Training Programs',
        description: 'Comprehensive upskilling programs focusing on digital literacy and modern teaching methods',
        impact: 'Improves quality of education delivery'
      },
      {
        title: 'Scholarship Expansion',
        description: 'Merit and need-based scholarships increased by 200%',
        impact: 'Reduces financial barriers for 5M students'
      },
      {
        title: 'Curriculum Reform',
        description: 'Updated syllabus aligned with industry requirements and global standards',
        impact: 'Better job readiness for graduates'
      }
    ],
    
    expectedOutcomes: [
      'Increase in literacy rate from 77% to 85%',
      'Reduction in student-teacher ratio from 30:1 to 20:1',
      '50% increase in digital literacy among students',
      'Creation of 500,000 education sector jobs',
      'Improved performance in international assessments'
    ],
    
    challenges: [
      'Infrastructure development in remote areas',
      'Teacher training and adaptation to new methods',
      'Ensuring quality control across all institutions',
      'Budget allocation and timely fund disbursement',
      'Technology adoption in low-resource settings'
    ],
    
    timeline: [
      { phase: 'Phase 1 (2026)', activities: 'Infrastructure assessment, pilot programs in 1000 schools' },
      { phase: 'Phase 2 (2027-2028)', activities: 'Large-scale implementation, teacher training programs' },
      { phase: 'Phase 3 (2029-2030)', activities: 'Full rollout, monitoring and evaluation' },
      { phase: 'Phase 4 (2031)', activities: 'Impact assessment, policy refinement' }
    ],
    
    stakeholders: [
      'Central & State Education Departments',
      'National Council of Educational Research and Training (NCERT)',
      'Private sector technology partners',
      'Teacher unions and associations',
      'Parent-teacher associations'
    ]
  },
  // Add more policies as needed
}

export default function PolicyDetailPage({ params }) {
  const router = useRouter()
  const [policy, setPolicy] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    const policyId = parseInt(params.id)
    const policyData = POLICY_DETAILS[policyId]
    
    if (policyData) {
      setPolicy(policyData)
    } else {
      // Redirect if policy not found
      router.push('/')
    }
  }, [params.id, router])

  if (!policy) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'features', label: 'Key Features', icon: Target },
    { id: 'impact', label: 'Expected Impact', icon: BarChart3 },
    { id: 'timeline', label: 'Timeline', icon: Clock },
  ]

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-40 glass-effect border-b border-gray-200/50 dark:border-gray-800/50"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-sm font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-4"
          >
            <ArrowLeft size={18} />
            Back to Home
          </button>
          
          <div className="flex items-start gap-4">
            <span className="text-5xl">{policy.icon}</span>
            <div className="flex-1">
              <h1 className="text-3xl font-display font-bold mb-2">{policy.title}</h1>
              <p className="text-gray-600 dark:text-gray-400">{policy.subtitle}</p>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400 text-sm font-medium">
              {policy.status}
            </span>
          </div>
        </div>
      </motion.header>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-7xl mx-auto px-4 py-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { icon: Building, label: 'Ministry', value: policy.ministry },
            { icon: TrendingUp, label: 'Budget', value: policy.budget },
            { icon: Users, label: 'Beneficiaries', value: policy.beneficiaries },
            { icon: Calendar, label: 'Duration', value: policy.duration },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="p-4 rounded-xl glass-effect border border-gray-200/50 dark:border-gray-800/50"
            >
              <div className="flex items-center gap-3 mb-2">
                <stat.icon className="w-5 h-5 text-primary-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</span>
              </div>
              <p className="font-semibold text-lg">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 mb-6">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap transition-all
                ${activeTab === tab.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'glass-effect hover:bg-gray-100 dark:hover:bg-gray-800/50'
                }
              `}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-4 pb-12"
      >
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl glass-effect border border-gray-200/50 dark:border-gray-800/50">
              <h2 className="text-2xl font-display font-bold mb-4">About This Policy</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                {policy.description}
              </p>
              
              <h3 className="text-xl font-semibold mb-3">Key Objectives</h3>
              <ul className="space-y-2">
                {policy.objectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl glass-effect border border-gray-200/50 dark:border-gray-800/50">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary-500" />
                Key Stakeholders
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {policy.stakeholders.map((stakeholder, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800/50"
                  >
                    <p className="text-sm font-medium">{stakeholder}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {policy.keyFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl glass-effect border border-gray-200/50 dark:border-gray-800/50"
              >
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {feature.description}
                </p>
                <div className="p-3 rounded-lg bg-primary-500/10 border border-primary-500/30">
                  <p className="text-sm text-primary-700 dark:text-primary-300 font-medium">
                    📊 {feature.impact}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'impact' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl glass-effect border border-gray-200/50 dark:border-gray-800/50">
              <h2 className="text-2xl font-display font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary-500" />
                Expected Outcomes
              </h2>
              <ul className="space-y-3">
                {policy.expectedOutcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl glass-effect border border-gray-200/50 dark:border-gray-800/50">
              <h2 className="text-2xl font-display font-bold mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-orange-500" />
                Potential Challenges
              </h2>
              <ul className="space-y-3">
                {policy.challenges.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="p-6 rounded-2xl glass-effect border border-gray-200/50 dark:border-gray-800/50">
            <h2 className="text-2xl font-display font-bold mb-6">Implementation Timeline</h2>
            <div className="space-y-6">
              {policy.timeline.map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-semibold">
                      {index + 1}
                    </div>
                    {index < policy.timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-primary-500/30 mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="text-lg font-semibold mb-2">{phase.phase}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{phase.activities}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
