import {
  Cloud, Shield, Code, TrendingUp, Database, Smartphone,
  Settings, BarChart
} from 'lucide-react';

const services = [
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services to optimize your business operations and reduce costs.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your data, networks, and applications from emerging threats.',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: Code,
    title: 'Custom Software Development',
    description: 'Tailored software solutions designed to meet your unique business requirements and drive growth.',
    color: 'from-teal-500 to-green-500'
  },
  {
    icon: TrendingUp,
    title: 'IT Consulting',
    description: 'Strategic technology consulting to align your IT infrastructure with business objectives.',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: Database,
    title: 'Data Analytics',
    description: 'Transform raw data into actionable insights with advanced analytics and business intelligence solutions.',
    color: 'from-violet-500 to-purple-500'
  },
  {
    icon: Settings,
    title: 'Digital Transformation',
    description: 'End-to-end digital transformation services to modernize your business processes and technology stack.',
    color: 'from-blue-600 to-indigo-600'
  },
  {
    icon: BarChart,
    title: 'Managed IT Services',
    description: '24/7 proactive monitoring, maintenance, and support to keep your systems running smoothly.',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
    color: 'from-rose-500 to-red-500'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive IT solutions tailored to accelerate your business growth and digital transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-pointer group border border-gray-100"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
