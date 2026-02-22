import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GraduationCap, Users, Calendar, FileText, CreditCard, ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Users, title: 'Student Hub', description: 'Centralized student profiles, enrollments & batch management' },
    { icon: Calendar, title: 'Smart Attendance', description: 'One-tap attendance with real-time analytics & trends' },
    { icon: FileText, title: 'Test Analytics', description: 'Create assessments, grade instantly & track progress' },
    { icon: CreditCard, title: 'Fee Tracker', description: 'Automated reminders, payment status & collection reports' },
  ];

  const stats = [
    { value: '100+', label: 'Institutes' },
    { value: '20K+', label: 'Students' },
    { value: '99.9%', label: 'Uptime' },
    { value: '4.8★', label: 'Rating' },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur">
        <div className="container mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary flex items-center justify-center shadow-md flex-shrink-0">
              <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 text-primary-foreground" />
            </div>
            <span className="text-lg sm:text-xl font-bold">EduFlow</span>
          </div>

          <Button
            onClick={() => navigate('/login')}
            className="rounded-xl bg-primary text-primary-foreground shadow-md hover:shadow-lg transition-all text-sm sm:text-base px-4 sm:px-6 h-9 sm:h-10"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24 md:pb-32 px-4 sm:px-6">
        <div className="container mx-auto text-center max-w-5xl">

          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border mb-6 sm:mb-8">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
            <span className="text-xs sm:text-sm text-muted-foreground">
              Trusted by 500+ Coaching Institutes
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight tracking-tight px-2">
            The Future of
            <br />
            <span className="text-primary">Institute Management</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 sm:mb-10 max-w-2xl mx-auto px-4">
            Streamline operations, empower teachers, and keep parents in the loop.
            All your coaching institute needs in one powerful platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">

            <Button
              onClick={() => navigate('/login')}
              size="lg"
              className="h-11 sm:h-12 px-6 sm:px-8 rounded-xl bg-primary text-primary-foreground shadow-md hover:shadow-lg text-sm sm:text-base"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/login')}
              className="h-11 sm:h-12 px-6 sm:px-8 rounded-xl text-sm sm:text-base"
            >
              Watch Demo
            </Button>

          </div>

          {/* STATS */}
          <div className="mt-12 sm:mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto px-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border rounded-xl sm:rounded-2xl p-4 sm:p-6 bg-card shadow-sm">
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">

          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-4">
              Powerful features designed specifically for modern coaching institutes
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="border rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-card shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl border rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 bg-card">

          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">

            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                Why Institutes Love EduFlow
              </h2>

              <div className="space-y-4 sm:space-y-6">
                {[
                  { icon: Zap, text: 'Save 10+ hours weekly on admin tasks' },
                  { icon: Shield, text: 'Bank-grade security for your data' },
                  { icon: Users, text: 'Real-time parent communication' },
                  { icon: Sparkles, text: 'Smart insights & analytics' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    </div>
                    <span className="text-sm sm:text-base font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border rounded-xl sm:rounded-2xl p-4 sm:p-6 space-y-4 bg-background shadow-sm">
              <span className="text-xs sm:text-sm text-muted-foreground">Today's Overview</span>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-secondary rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <p className="text-xl sm:text-2xl font-bold">94%</p>
                  <p className="text-xs text-muted-foreground">Attendance</p>
                </div>
                <div className="bg-secondary rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <p className="text-xl sm:text-2xl font-bold text-primary">₹2.4L</p>
                  <p className="text-xs text-muted-foreground">Collections</p>
                </div>
              </div>

              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-primary rounded-full" />
              </div>

              <p className="text-xs text-muted-foreground">
                85% of monthly target achieved
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-4xl text-center border rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 bg-primary">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground mb-3 sm:mb-4">
            Ready to Transform Your Institute?
          </h2>

          <p className="text-primary-foreground/80 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Join 500+ institutes already using EduFlow to streamline operations.
          </p>

          <Button
            size="lg"
            onClick={() => navigate('/login')}
            className="bg-white text-primary hover:bg-white/90 rounded-xl h-11 sm:h-12 px-6 sm:px-8 shadow-md text-sm sm:text-base"
          >
            Start Free Trial
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Button>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 sm:py-8 px-4 sm:px-6 border-t">
        <div className="container mx-auto text-center text-muted-foreground text-xs sm:text-sm">
          <p>© 2024 EduFlow. Built for modern coaching institutes.</p>
        </div>
      </footer>

    </div>
  );
};

export default Landing;
