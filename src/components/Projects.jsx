const items = [
  {
    title: 'Onboarding Service API',
    desc: 'Spring Boot microservice for user onboarding with OTP verification.',
    link: '#'
  },
  {
    title: 'Notification Service',
    desc: 'AWS SNS-based service to send SMS and email alerts in real time.',
    link: '#'
  },
  {
    title: 'Performance Monitoring Tool',
    desc: 'Python + Docker app tracking page performance, storing data in S3.',
    link: '#'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-blue-700">Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {items.map((p, idx) => (
            <a key={idx} href={p.link} className="group block rounded-2xl bg-white p-6 shadow hover:shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-700">{p.title}</h3>
              <p className="mt-2 text-gray-600">{p.desc}</p>
              <span className="mt-4 inline-block text-blue-700 group-hover:underline">View Project →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
