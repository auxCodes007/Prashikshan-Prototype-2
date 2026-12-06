import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight, Users, Target, TrendingUp, Building2 } from 'lucide-react'
import { industryBenefits, challengePoints } from '../data/mockData'
import { BRAND } from '../config/brand'

const IndustryBenefits = () => {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="mb-20">
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Why industries and institutions join
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Close the gap between what is taught and what industry expects
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {industryBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                >
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <p className="text-gray-700 font-medium">{benefit}</p>
                </motion.div>
              ))}

              <div className="grid sm:grid-cols-3 gap-4 mt-8">
                {[
                  { Icon: Users, color: 'text-blue-500', label: 'Right-skilled candidates' },
                  { Icon: Target, color: 'text-green-500', label: 'Faster shortlisting' },
                  { Icon: TrendingUp, color: 'text-purple-500', label: 'Skill demand insights' },
                ].map(({ Icon, color, label }) => (
                  <div key={label} className="text-center p-4 bg-white rounded-xl shadow-sm">
                    <Icon className={`w-8 h-8 ${color} mx-auto mb-2`} />
                    <p className="text-sm font-medium text-gray-700">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-2">The gap we close</h3>
                <p className="text-gray-600 mb-6">Skills taught in classrooms do not always match what industry needs. This hurts three groups.</p>
                <div className="space-y-4">
                  {challengePoints.map((c) => (
                    <div key={c.id} className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {c.id}
                      </div>
                      <p className="text-gray-700">
                        <span className="font-semibold">{c.who}:</span> {c.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-8 lg:p-12 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex p-4 bg-white/20 rounded-2xl mb-6">
            <Building2 className="w-12 h-12 text-white" />
          </div>

          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Bring your institution or company on board
          </h3>

          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Connect your students, faculty or hiring team to {BRAND.name} and start mapping skills to opportunities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`mailto:${BRAND.partnerEmail}`}
              className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-4 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg flex items-center justify-center space-x-2 group"
            >
              <span>Request a demo</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mt-12 text-left">
            {[
              { title: 'Single sign-in per role', text: 'Students, academicians, industry and institution staff each see only what they need.' },
              { title: 'Connected systems', text: 'Link learning platforms, certification providers and your institutional database.' },
              { title: 'Analytics and reports', text: 'Dashboards on skill development, internships, placements and skill demand.' },
            ].map((f) => (
              <div key={f.title} className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                <CheckCircle className="w-8 h-8 text-white mb-3" />
                <h4 className="font-semibold text-white mb-2">{f.title}</h4>
                <p className="text-primary-100 text-sm">{f.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default IndustryBenefits
