import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { mockBatches, mockStudents } from '@/data/mockData';
import { Calendar, Check, X, Clock, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const TeacherAttendance = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const teacherBatches = mockBatches.filter(
    (b) => b.teacherId === user?.id
  );

  const [selectedBatch, setSelectedBatch] = useState(
    teacherBatches[0]?.id || ''
  );

  const [selectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const batchStudents = mockStudents.filter(
    (s) => s.batchId === selectedBatch
  );

  const [attendance, setAttendance] = useState<
    Record<string, 'present' | 'absent' | 'late'>
  >({});

  const handleAttendance = (
    studentId: string,
    status: 'present' | 'absent' | 'late'
  ) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSubmitAttendance = () => {
    const markedCount = Object.keys(attendance).length;
    if (markedCount === 0) {
      toast({
        title: "No attendance marked",
        description: "Please mark attendance for at least one student",
      });
      return;
    }
    
    toast({
      title: "Success",
      description: `Attendance submitted for ${markedCount} student(s)`,
    });
    setAttendance({});
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Attendance</h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Mark daily attendance
            </p>
          </div>

          <div className="border rounded-xl px-4 sm:px-5 py-2 sm:py-3 flex items-center gap-2 sm:gap-3 bg-card shadow-sm text-sm sm:text-base">
            <Calendar className="h-4 w-4 text-primary flex-shrink-0" />
            <span className="font-medium truncate">
              {new Date(selectedDate).toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </span>
          </div>
        </div>

        {/* BATCH SELECTOR */}
        <div className="flex gap-3 flex-wrap">
          {teacherBatches.map((batch) => (
            <button
              key={batch.id}
              onClick={() => setSelectedBatch(batch.id)}
              className={cn(
                "px-5 py-2.5 rounded-xl font-medium border transition-all",
                selectedBatch === batch.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card hover:bg-muted"
              )}
            >
              {batch.name}
            </button>
          ))}
        </div>

        {/* ATTENDANCE LIST */}
        <div className="border rounded-2xl overflow-hidden bg-card shadow-sm">

          <div className="p-5 border-b bg-muted/30">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">
                {teacherBatches.find(
                  (b) => b.id === selectedBatch
                )?.name}
              </h2>

              <span className="text-sm text-muted-foreground">
                {batchStudents.length} students
              </span>
            </div>
          </div>

          <div className="divide-y">
            {batchStudents.map((student) => {
              const status = attendance[student.id];

              return (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-5 hover:bg-muted/30 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold">
                      {student.name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Roll: {student.id}
                      </p>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex gap-2">

                    <button
                      onClick={() =>
                        handleAttendance(student.id, 'present')
                      }
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center border transition",
                        status === 'present'
                          ? "bg-green-600 text-white"
                          : "bg-muted hover:bg-green-100"
                      )}
                    >
                      <Check className="h-5 w-5" />
                    </button>

                    <button
                      onClick={() =>
                        handleAttendance(student.id, 'absent')
                      }
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center border transition",
                        status === 'absent'
                          ? "bg-red-600 text-white"
                          : "bg-muted hover:bg-red-100"
                      )}
                    >
                      <X className="h-5 w-5" />
                    </button>

                    <button
                      onClick={() =>
                        handleAttendance(student.id, 'late')
                      }
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center border transition",
                        status === 'late'
                          ? "bg-yellow-500 text-white"
                          : "bg-muted hover:bg-yellow-100"
                      )}
                    >
                      <Clock className="h-5 w-5" />
                    </button>

                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-5 border-t bg-muted/30">
            <Button 
              className="w-full sm:w-auto rounded-xl bg-primary text-primary-foreground shadow-md hover:shadow-lg"
              onClick={handleSubmitAttendance}
            >
              <Save className="h-4 w-4 mr-2" />
              Save Attendance
            </Button>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};

export default TeacherAttendance;
