import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import { useAuth } from '@/contexts/AuthContext';
import { mockBatches, mockTests } from '@/data/mockData';
import { Users, BookOpen, Calendar, FileText, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const teacherBatches = mockBatches.filter(
    (b) => b.teacherId === user?.id
  );

  const totalStudents = teacherBatches.reduce(
    (sum, b) => sum + b.studentCount,
    0
  );

  const recentTests = mockTests
    .filter((t) => teacherBatches.some((b) => b.id === t.batchId))
    .slice(0, 3);

  const handleViewAllTests = () => {
    toast({
      title: "Navigating",
      description: "Going to Tests & Results page...",
    });
    navigate("/teacher/tests");
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Welcome, {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Here's an overview of your classes
          </p>
        </div>

        {/* STATS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="My Batches"
            value={teacherBatches.length}
            icon={BookOpen}
            variant="primary"
          />
          <StatCard
            title="Total Students"
            value={totalStudents}
            icon={Users}
          />
          <StatCard
            title="Tests Created"
            value={recentTests.length}
            icon={FileText}
          />
          <StatCard
            title="Today's Classes"
            value={2}
            icon={Calendar}
            variant="success"
          />
        </div>

        {/* MY BATCHES */}
        <div>
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <h2 className="text-lg sm:text-xl font-semibold">My Batches</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {teacherBatches.map((batch) => (
              <div
                key={batch.id}
                className="border rounded-xl sm:rounded-2xl p-4 sm:p-6 bg-card shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-base sm:text-lg truncate">
                      {batch.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {batch.subject}
                    </p>
                  </div>

                  <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-primary/10 text-primary flex-shrink-0">
                    {batch.studentCount} students
                  </span>
                </div>

                <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t">
                  <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    <span className="truncate">{batch.schedule}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT TESTS */}
        <div className="border rounded-xl sm:rounded-2xl p-4 sm:p-6 bg-card shadow-sm">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-base sm:text-lg font-semibold">
              Recent Tests
            </h2>

            <Button
              variant="ghost"
              size="sm"
              className="text-primary flex items-center gap-1 text-xs sm:text-sm"
              onClick={handleViewAllTests}
            >
              View all <ArrowUpRight className="h-3 w-3" />
            </Button>
          </div>

          <div className="space-y-3">
            {recentTests.map((test) => {
              const batch = mockBatches.find(
                (b) => b.id === test.batchId
              );

              return (
                <div
                  key={test.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-muted/40 hover:bg-muted/60 transition"
                >
                  <div>
                    <p className="font-medium">{test.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {batch?.name} • {test.subject}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold">
                      {test.totalMarks} marks
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(test.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
