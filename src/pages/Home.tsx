/*import { ArrowRight, Calendar, Users, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScheduleStore } from '../store/scheduleStore';

export default function Home() {
  const tasks = useScheduleStore((state) => state.tasks);
  const pendingTasks = tasks.filter(task => task.status === 'pending').length;
  const completedTasks = tasks.filter(task => task.status === 'approved').length;

  return (
    <div className="min-h-screen">
      {/* Hero Section }
      <div className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white to-purple-50">
        {/* Animated Background Elements }
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-purple-200/30 rounded-full blur-3xl -top-20 -left-20 animate-[float_8s_ease-in-out_infinite]"></div>
          <div className="absolute w-[500px] h-[500px] bg-indigo-200/30 rounded-full blur-3xl -bottom-32 -right-20 animate-[float_10s_ease-in-out_infinite]"></div>
          <div className="absolute w-80 h-80 bg-pink-200/30 rounded-full blur-3xl top-1/3 left-1/3 animate-[float_9s_ease-in-out_infinite]"></div>
        </div>

        {/* Content }
        <div className="relative z-10 text-center px-4 space-y-12">
          <h1 className="text-7xl font-bold mb-6 text-black">
            Campus <span className="text-purple-600">Maintenance</span>
          </h1>

          {/* Stats Section }
          <div className="flex justify-center gap-8">
            <div className="bg-white p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 animate-[float_4s_ease-in-out_infinite]">
              <Calendar className="h-8 w-8 text-purple-600 mb-2 mx-auto" />
              <h3 className="text-xl font-semibold text-black mb-2">Pending Tasks</h3>
              <p className="text-4xl font-bold text-purple-600">{pendingTasks}</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 animate-[float_4s_ease-in-out_infinite] delay-100">
              <CheckCircle className="h-8 w-8 text-purple-600 mb-2 mx-auto" />
              <h3 className="text-xl font-semibold text-black mb-2">Completed</h3>
              <p className="text-4xl font-bold text-purple-600">{completedTasks}</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 animate-[float_4s_ease-in-out_infinite] delay-200">
              <Users className="h-8 w-8 text-purple-600 mb-2 mx-auto" />
              <h3 className="text-xl font-semibold text-black mb-2">Staff</h3>
              <p className="text-4xl font-bold text-purple-600">50+</p>
            </div>
          </div>

          {/* CTA Buttons }
          <div className="flex gap-6 justify-center mt-12">
            <Link
              to="/schedule"
              className="px-8 py-4 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center"
            >
              Schedule Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold hover:bg-purple-50 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl border border-purple-200"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Scroll Indicator }
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-1 h-16 bg-purple-600/20 rounded-full relative">
            <div className="absolute top-0 left-0 w-full h-1/3 bg-purple-600 rounded-full animate-[slideDown_2s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </div>

      {/* Additional Content Sections }
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-black mb-16">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Maintenance', 'Repairs', 'Support'].map((service, index) => (
              <div 
                key={service}
                className="bg-purple-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-2xl font-semibold text-black mb-4">{service}</h3>
                <p className="text-gray-600">Professional {service.toLowerCase()} services for your campus needs.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}*/
import { ArrowRight, Calendar, Users, CheckCircle, Building, Wrench, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useScheduleStore } from '../store/scheduleStore';
import { useAuthStore } from '../store/authStore';

export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const tasks = useScheduleStore((state) => state.tasks);
  const pendingTasks = tasks.filter(task => task.status === 'pending').length;
  const completedTasks = tasks.filter(task => task.status === 'approved').length;

  const handleScheduleClick = () => {
    if (!isAuthenticated) {
      navigate('/signup');
    } else {
      navigate('/dashboard/schedule');
    }
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <div className="relative h-screen">
        {/* Animated Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center animate-fade-in"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-indigo-900/90" />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500/20 rounded-full animate-float" style={{ animationDelay: '0s' }} />
          <div className="absolute top-40 right-20 w-32 h-32 bg-indigo-500/20 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-pink-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-in-left">
              Smart Campus
              <span className="text-purple-300"> Maintenance</span>
            </h1>
            <p className="text-xl text-purple-100 mb-8 animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
              Streamline your campus maintenance with our intelligent scheduling system.
              Experience efficient task management and real-time updates.
            </p>

            <div className="flex flex-wrap gap-4 mb-12 animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
              <button
                onClick={handleScheduleClick}
                className="px-8 py-4 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center"
              >
                Schedule Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold hover:bg-white/20 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl border border-white/20"
              >
                Learn More
              </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Building, label: 'Facilities', value: '5+' },
                { icon: Wrench, label: 'Expert Staff', value: '50+' },
                { icon: Clock, label: 'Response Time', value: '24/7' }
              ].map((stat, index) => (
                <div 
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 transform transition-all duration-500 hover:scale-105 hover:bg-white/20"
                  style={{ animation: 'scaleIn 0.5s ease-out forwards', animationDelay: `${0.6 + index * 0.2}s` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-500/20 rounded-lg">
                      <stat.icon className="h-6 w-6 text-purple-300" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{stat.label}</h3>
                      <p className="text-2xl font-bold text-purple-300">{stat.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-lg border-t border-white/10 animate-slide-down">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Calendar, title: 'Easy Scheduling', desc: 'Book maintenance slots instantly' },
                { icon: Users, title: 'Expert Workers', desc: 'Skilled maintenance staff' },
                { icon: CheckCircle, title: 'Real-time Updates', desc: 'Track maintenance progress' }
              ].map((feature, index) => (
                <div 
                  key={feature.title}
                  className="flex items-center gap-4 transform transition-all duration-500 hover:translate-y-[-5px]"
                  style={{ animation: 'fadeIn 0.5s ease-out forwards', animationDelay: `${1.2 + index * 0.2}s` }}
                >
                  <div className="p-3 bg-purple-500/20 rounded-lg">
                    <feature.icon className="h-6 w-6 text-purple-300" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{feature.title}</h3>
                    <p className="text-purple-200">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Regular Maintenance',
                icon: Wrench,
                description: 'Scheduled maintenance to keep facilities in top condition'
              },
              {
                title: 'Emergency Repairs',
                icon: Clock,
                description: '24/7 emergency maintenance support'
              },
              {
                title: 'Facility Management',
                icon: Building,
                description: 'Comprehensive facility management solutions'
              }
            ].map((service, index) => (
              <div 
                key={service.title}
                className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
                style={{ animation: 'scaleIn 0.5s ease-out forwards', animationDelay: `${index * 0.2}s` }}
              >
                <service.icon className="h-12 w-12 text-purple-600 mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}