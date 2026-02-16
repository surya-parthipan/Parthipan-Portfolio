import { motion } from 'motion/react'
import { Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    role: 'Senior Data Engineer',
    company: 'Tech Innovators Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    description:
      'Leading the data platform team, architecting enterprise-scale data solutions and mentoring junior engineers.',
    achievements: [
      'Architected real-time data platform processing 50M+ events daily',
      'Reduced data pipeline costs by 45% through optimization',
      'Led migration to Databricks, improving query performance 5x',
    ],
  },
  {
    role: 'Data Engineer',
    company: 'DataFlow Systems',
    location: 'Seattle, WA',
    period: '2020 - 2022',
    description:
      'Built and maintained data pipelines for analytics and machine learning teams.',
    achievements: [
      'Developed ETL pipelines processing 10TB+ data daily',
      'Implemented data quality framework reducing errors by 80%',
      'Built feature store serving 50+ ML models',
    ],
  },
  {
    role: 'Junior Data Engineer',
    company: 'Analytics Corp',
    location: 'Austin, TX',
    period: '2019 - 2020',
    description:
      'Started career building foundational data infrastructure and learning big data technologies.',
    achievements: [
      'Built first production Spark jobs for data processing',
      'Created dashboards used by 100+ business users',
      'Earned AWS and Azure certifications',
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative py-32 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-light text-slate-900 mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Experience
          </h2>
          <div className="w-16 h-px bg-slate-900 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A journey of continuous growth in data engineering
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-12">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 border-l-2 border-slate-200"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-4 border-slate-50" />

              <div className="pb-12">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-1">
                      {experience.role}
                    </h3>
                    <p className="text-slate-600 font-medium">
                      {experience.company}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end gap-1 mt-2 md:mt-0">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Calendar className="w-4 h-4" />
                      {experience.period}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <MapPin className="w-4 h-4" />
                      {experience.location}
                    </div>
                  </div>
                </div>

                <p className="text-slate-600 mb-4">{experience.description}</p>

                <ul className="space-y-2">
                  {experience.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
