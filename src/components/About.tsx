import { Target, Users, Award, Zap } from 'lucide-react';

const stats = [
  { number: '500+', label: 'Projects Completed' },
  { number: '200+', label: 'Happy Clients' },
  { number: '50+', label: 'Expert Team Members' },
  { number: '15+', label: 'Years of Excellence' }
];

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'Committed to delivering innovative solutions that drive measurable business results.'
  },
  {
    icon: Users,
    title: 'Client-Centric',
    description: 'Your success is our priority. We build lasting partnerships based on trust and transparency.'
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Maintaining the highest standards of quality in everything we deliver.'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Staying ahead of technology trends to provide cutting-edge solutions.'
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Leading the Way in{' '}
              <span className="bg-gradient-to-r from-blue-600 to-red-500 bg-clip-text text-transparent">
                Digital Innovation
              </span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Avyanna Ventures is a premier IT services company dedicated to transforming businesses
              through innovative technology solutions. With over 15 years of experience, we've helped
              hundreds of organizations navigate their digital transformation journey.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Our team of seasoned professionals brings deep expertise across cloud computing,
              cybersecurity, software development, and data analytics. We don't just implement
              technology—we create strategic partnerships that drive sustainable growth.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you're a startup looking to scale or an enterprise modernizing legacy systems,
              we have the expertise and commitment to turn your vision into reality.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-red-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-red-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <value.icon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
