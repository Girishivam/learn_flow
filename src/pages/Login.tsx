import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { GraduationCap, ArrowLeft, Mail, Lock, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const success = await login(email, password);

    if (success) {
      toast.success('Welcome back!');
      const user = (await import('@/data/mockData')).mockUsers.find(
        u => u.email.toLowerCase() === email.toLowerCase()
      );
      if (user) {
        navigate(`/${user.role}`);
      }
    } else {
      toast.error('Invalid credentials. Try one of the demo accounts.');
    }

    setIsLoading(false);
  };

  const demoAccounts = [
    { role: 'Admin', email: 'admin@coaching.com', icon: '👑' },
    { role: 'Teacher', email: 'rahul@coaching.com', icon: '📚' },
    { role: 'Parent', email: 'amit.parent@email.com', icon: '👨‍👩‍👧' },
  ];

  const loginAsDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row relative overflow-hidden">

      {/* LEFT PANEL */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-16 py-8 sm:py-12 relative z-10">
        <div className="max-w-md w-full mx-auto">

          {/* BACK BUTTON */}
          <Button
            variant="ghost"
            className="mb-6 sm:mb-8 -ml-2 text-muted-foreground hover:text-foreground transition-colors text-sm sm:text-base"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          {/* LOGO */}
          <div className="flex items-center gap-2 sm:gap-3 mb-8 sm:mb-10">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary flex items-center justify-center shadow-md flex-shrink-0">
              <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
            </div>
            <span className="text-xl sm:text-2xl font-bold">EduFlow</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2 sm:mb-3">
            Welcome back
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-10">
            Sign in to continue to your dashboard
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* EMAIL */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm sm:text-base">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 sm:pl-11 h-11 sm:h-12 bg-background border rounded-xl focus-visible:ring-2 focus-visible:ring-primary text-sm sm:text-base"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm sm:text-base">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 sm:pl-11 h-11 sm:h-12 bg-background border rounded-xl focus-visible:ring-2 focus-visible:ring-primary text-sm sm:text-base"
                  required
                />
              </div>
            </div>

            {/* SIGN IN BUTTON */}
            <Button
              type="submit"
              size="lg"
              disabled={isLoading}
              className="w-full h-11 sm:h-12 rounded-xl bg-primary text-primary-foreground font-semibold shadow-md hover:shadow-lg hover:scale-[1.01] transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary text-sm sm:text-base"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>

          </form>

          {/* DEMO ACCOUNTS */}
          <div className="mt-8 sm:mt-12">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
              <p className="text-xs sm:text-sm text-muted-foreground">Quick demo access</p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {demoAccounts.map((account) => (
                <button
                  key={account.role}
                  onClick={() => loginAsDemo(account.email)}
                  className="rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border bg-card hover:bg-accent hover:shadow-md transition-all duration-300 group"
                >
                  <span className="text-xl sm:text-2xl mb-1 sm:mb-2 block group-hover:scale-110 transition-transform">
                    {account.icon}
                  </span>
                  <span className="text-xs sm:text-sm font-medium">
                    {account.role}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-8 xl:p-12 relative border-l">
        <div className="max-w-lg text-center px-4">
          <div className="w-24 h-24 xl:w-32 xl:h-32 mx-auto mb-6 xl:mb-10 rounded-2xl xl:rounded-3xl bg-primary flex items-center justify-center shadow-lg">
            <GraduationCap className="h-12 w-12 xl:h-16 xl:w-16 text-primary-foreground" />
          </div>

          <h2 className="text-2xl xl:text-3xl font-bold mb-3 xl:mb-4">
            Manage Smarter, Teach Better
          </h2>

          <p className="text-muted-foreground text-base xl:text-lg leading-relaxed">
            Everything you need to run a successful coaching institute, all in one platform.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Login;
