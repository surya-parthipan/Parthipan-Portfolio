import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Real-Time Analytics Platform',
    description:
      'Built an end-to-end streaming analytics platform processing 10M+ events/day with sub-second latency.',
    tags: ['Apache Kafka', 'Spark Streaming', 'Delta Lake', 'Databricks'],
    metrics: { events: '10M+/day', latency: '<1s', uptime: '99.99%' },
  },
  {
    title: 'Enterprise Data Lake',
    description:
      'Architected a multi-petabyte data lake on Azure with medallion architecture for 500+ users.',
    tags: ['Azure Data Lake', 'Databricks', 'Delta Lake', 'Unity Catalog'],
    metrics: { volume: '5PB+', users: '500+', savings: '40%' },
  },
  {
    title: 'ML Feature Store',
    description:
      'Developed a centralized feature store serving 100+ ML models with real-time computation.',
    tags: ['PySpark', 'Feast', 'Redis', 'Kubernetes'],
    metrics: { models: '100+', features: '5000+', faster: '60%' },
  },
  {
    title: 'Data Quality Framework',
    description:
      'Created automated data quality monitoring with anomaly detection across 200+ pipelines.',
    tags: ['Great Expectations', 'Airflow', 'dbt', 'Python'],
    metrics: { pipelines: '200+', issues: '-85%', sla: '99.5%' },
  },
  {
    title: 'Cloud Migration',
    description:
      'Led migration of legacy data warehouse to Azure Synapse with 3x performance improvement.',
    tags: ['Azure Synapse', 'Azure Data Factory', 'Terraform', 'Python'],
    metrics: { performance: '3x', cost: '-50%', tables: '1000+' },
  },
  {
    title: 'ETL Orchestration Platform',
    description:
      'Built self-service ETL platform enabling business teams to create pipelines independently.',
    tags: ['Apache Airflow', 'Python', 'React', 'PostgreSQL'],
    metrics: { dags: '500+', selfService: '80%', faster: '70%' },
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative py-32 bg-white">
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
            Featured Projects
          </h2>
          <div className="w-16 h-px bg-slate-900 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Data engineering solutions that drive business value
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group p-8 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-900 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-slate-900">
                  {project.title}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" />
              </div>

              <p className="text-slate-600 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Metrics */}
              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-slate-200">
                {Object.entries(project.metrics).map(([key, value]) => (
                  <div key={key}>
                    <div className="text-lg font-semibold text-slate-900 font-mono">
                      {value}
                    </div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider">
                      {key}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs text-slate-600 bg-white border border-slate-200 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
