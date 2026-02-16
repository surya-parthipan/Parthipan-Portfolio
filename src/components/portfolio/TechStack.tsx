import { motion } from 'motion/react'

const technologies = [
  { name: 'Apache Spark', category: 'Processing' },
  { name: 'PySpark', category: 'Processing' },
  { name: 'Databricks', category: 'Platform' },
  { name: 'Azure Data Factory', category: 'Cloud' },
  { name: 'Azure Synapse', category: 'Cloud' },
  { name: 'Apache Kafka', category: 'Streaming' },
  { name: 'Spark Streaming', category: 'Streaming' },
  { name: 'Delta Lake', category: 'Storage' },
  { name: 'Snowflake', category: 'Platform' },
  { name: 'Apache Airflow', category: 'Orchestration' },
  { name: 'dbt', category: 'Transformation' },
  { name: 'Python', category: 'Language' },
  { name: 'SQL', category: 'Language' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Kubernetes', category: 'DevOps' },
  { name: 'Terraform', category: 'Infrastructure' },
]

export function TechStack() {
  return (
    <section id="skills" className="relative py-32 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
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
            Technical Skills
          </h2>
          <div className="w-16 h-px bg-slate-900 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Modern data engineering tools and technologies
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              whileHover={{ y: -4 }}
              className="p-6 bg-white border border-slate-200 rounded-lg hover:border-slate-900 hover:shadow-sm transition-all duration-300"
            >
              <h3 className="font-medium text-slate-900 mb-1">{tech.name}</h3>
              <p className="text-xs text-slate-500 uppercase tracking-wider">
                {tech.category}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
