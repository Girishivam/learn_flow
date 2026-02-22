import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import StatusBadge from '@/components/dashboard/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mockFees, mockStudents } from '@/data/mockData';
import { CreditCard, CheckCircle, Clock, AlertCircle, MoreVertical, Eye, Send, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AdminFees = () => {
  const [isRemindDialogOpen, setIsRemindDialogOpen] = useState(false);
  const [selectedFeeId, setSelectedFeeId] = useState<string | null>(null);
  const { toast } = useToast();

  const paidFees = mockFees.filter(f => f.status === 'paid');
  const pendingFees = mockFees.filter(f => f.status === 'pending');
  const overdueFees = mockFees.filter(f => f.status === 'overdue');

  const totalCollected = paidFees.reduce((sum, f) => sum + f.amount, 0);

  const handleViewFee = (feeId: string) => {
    setSelectedFeeId(feeId);
    toast({
      title: "Fee Details",
      description: `Loading details for fee ${feeId}`
    });
  };

  const handleSendReminder = (feeId: string) => {
    setSelectedFeeId(feeId);
    setIsRemindDialogOpen(true);
  };

  const handleMarkAsPaid = (feeId: string) => {
    toast({
      title: "Success",
      description: `Fee ${feeId} marked as paid`,
    });
  };

  const handleSendReminderEmail = () => {
    setIsRemindDialogOpen(false);
    toast({
      title: "Success",
      description: "Payment reminder sent to student!",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Fee Management</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Track and manage student fees
          </p>
        </div>

        {/* STATS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Collected"
            value={`₹${totalCollected.toLocaleString()}`}
            icon={CreditCard}
            variant="success"
          />
          <StatCard
            title="Paid"
            value={paidFees.length}
            icon={CheckCircle}
            variant="success"
          />
          <StatCard
            title="Pending"
            value={pendingFees.length}
            icon={Clock}
            variant="warning"
          />
          <StatCard
            title="Overdue"
            value={overdueFees.length}
            icon={AlertCircle}
            variant="warning"
          />
        </div>

        {/* FEES TABLE */}
        <div className="border rounded-xl sm:rounded-2xl overflow-hidden bg-card shadow-sm">

          <div className="p-4 sm:p-6 border-b">
            <h2 className="text-base sm:text-lg font-semibold">
              December 2024 Fees
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm min-w-[640px]">

              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left py-3 px-4 sm:py-4 sm:px-6 font-semibold text-muted-foreground">
                    Student
                  </th>
                  <th className="text-left py-3 px-4 sm:py-4 sm:px-6 font-semibold text-muted-foreground">
                    Month
                  </th>
                  <th className="text-left py-3 px-4 sm:py-4 sm:px-6 font-semibold text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 sm:py-4 sm:px-6 font-semibold text-muted-foreground">
                    Due Date
                  </th>
                  <th className="text-left py-3 px-4 sm:py-4 sm:px-6 font-semibold text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 sm:py-4 sm:px-6 font-semibold text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {mockFees.map((fee) => {
                  const student = mockStudents.find(
                    s => s.id === fee.studentId
                  );

                  return (
                    <tr
                      key={fee.id}
                      className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                    >
                      <td className="py-3 px-4 sm:py-4 sm:px-6">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs sm:text-sm flex-shrink-0">
                            {student?.name.charAt(0)}
                          </div>
                          <span className="font-medium text-xs sm:text-sm truncate">
                            {student?.name}
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-4 sm:py-4 sm:px-6 text-muted-foreground whitespace-nowrap">
                        {fee.month}
                      </td>

                      <td className="py-3 px-4 sm:py-4 sm:px-6 font-semibold whitespace-nowrap">
                        ₹{fee.amount.toLocaleString()}
                      </td>

                      <td className="py-3 px-4 sm:py-4 sm:px-6 text-muted-foreground whitespace-nowrap">
                        {new Date(fee.dueDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </td>

                      <td className="py-3 px-4 sm:py-4 sm:px-6">
                        <StatusBadge status={fee.status} />
                      </td>

                      <td className="py-3 px-4 sm:py-4 sm:px-6">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-xl h-8 w-8 sm:h-10 sm:w-10">
                              <MoreVertical className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewFee(fee.id)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            {fee.status !== 'paid' && (
                              <>
                                <DropdownMenuItem onClick={() => handleSendReminder(fee.id)}>
                                  <Send className="h-4 w-4 mr-2" />
                                  Send Reminder
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleMarkAsPaid(fee.id)}>
                                  <Check className="h-4 w-4 mr-2" />
                                  Mark as Paid
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>

        </div>

      </div>

      {/* SEND REMINDER DIALOG */}
      <Dialog open={isRemindDialogOpen} onOpenChange={setIsRemindDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Payment Reminder</DialogTitle>
            <DialogDescription>
              A payment reminder email will be sent to the student
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              The student will receive an email reminder about their pending fee payment.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-end pt-4">
              <Button 
                variant="outline" 
                onClick={() => setIsRemindDialogOpen(false)}
                className="w-full sm:w-auto text-sm sm:text-base"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleSendReminderEmail}
                className="w-full sm:w-auto text-sm sm:text-base"
              >
                Send Reminder
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default AdminFees;
