import React from 'react'
import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import { SIH } from '../config/brand'

const rows = [
  ['Problem Statement ID', SIH.psNumber],
  ['PS Number', SIH.psId],
  ['Organization', SIH.organization],
  ['Category', SIH.category],
  ['Theme', SIH.theme],
]

const ProblemStatement = () => (
  <section id="problem-statement" className="section-padding bg-white">
    <div className="container-custom">
      <motion.div
        className="bg-gradient-to-br from-primary-50 to-white border border-primary-200 rounded-2xl p-8 lg:p-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-primary-600 rounded-xl text-white">
            <Trophy className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-primary-700 uppercase tracking-wide">{SIH.edition}</p>
        </div>
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">{SIH.title}</h2>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {rows.map(([k, v]) => (
            <div key={k} className="bg-white rounded-xl border border-gray-200 p-4">
              <dt className="text-xs text-gray-500 mb-1">{k}</dt>
              <dd className="font-semibold text-gray-900">{v}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </div>
  </section>
)

export default ProblemStatement
