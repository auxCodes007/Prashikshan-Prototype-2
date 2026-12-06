import React from 'react'
import { motion } from 'framer-motion'
import {
  ClipboardCheck,
  Compass,
  Briefcase,
  GraduationCap,
  UserCog,
  Network,
  BarChart3,
  BadgeCheck,
  ShieldCheck,
} from 'lucide-react'
import { featuresData, platformCapabilities } from '../data/mockData'

const Features = () => {
  const icons = {
    'clipboard-check': ClipboardCheck,
    compass: Compass,
    briefcase: Briefcase,
    'graduation-cap': GraduationCap,
    'user-cog': UserCog,
    network: Network,
    'bar-chart-3': BarChart3,
    'badge-check': BadgeCheck,
  }
  const getIcon = (iconName) => {
    const Icon = icons[iconName] || ShieldCheck
    return <Icon className="w-8 h-8" />
  }

  const getIconColor = (index) => {
    const colors = [
      'text-emerald-600 bg-emerald-100',
      'text-blue-600 bg-blue-100',
      'text-purple-600 bg-purple-100',
      'text-orange-600 bg-orange-100',
      'text-red-600 bg-red-100',
      'text-indigo-600 bg-indigo-100',
      'text-teal-600 bg-teal-100',
      'text-pink-600 bg-pink-100'
    ]
    return colors[index % colors.length]
  }

  return (
    <section id="features" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Portal features
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            One portal that supports the full lifecycle of skill development, internships and placements
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresData.map((feature, index) => (
            <motion.div
              key={feature.id}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <motion.div
                className={`inline-flex p-4 rounded-xl mb-6 ${getIconColor(index)} group-hover:scale-110 transition-transform duration-300`}
                whileHover={{ rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {getIcon(feature.icon)}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        {/* Additional info section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Built for a secure, scalable platform
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto mb-6">
              Every role gets its own workspace, and every document and record stays protected.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm max-w-4xl mx-auto text-left">
              {platformCapabilities.map((c) => (
                <div key={c} className="flex items-start space-x-2 text-gray-600">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features