import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatusBadge from '@/components/dashboard/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import {
  getStudentsByParent,
  getFeesByStudent,
  getBatchById,
} from '@/data/mockData';
import { CreditCard, Calendar, AlertCircle } from 'lucide-react';

const ParentFees = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState<any>(null);
  const children = getStudentsByParent(user?.id || '');

  const handlePayNow = (fee: any) => {
    setSelectedFee(fee);
    setIsPaymentDialogOpen(true);
  };

  const handleProcessPayment = () => {
    setIsPaymentDialogOpen(false);
    toast({
      title: "Payment Successful",
      description: `Fee payment of ₹${selectedFee?.amount} has been processed successfully!`,
    });
    setSelectedFee(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Fee Status</h1>
          <p className="text-muted-foreground mt-1">
            View payment status and history
          </p>
        </div>

        {/* CHILDREN */}
        {children.map((child) => {
          const batch = getBatchById(child.batchId);
          const fees = getFeesByStudent(child.id);

          const totalPaid = fees
            .filter((f) => f.status === 'paid')
            .reduce((sum, f) => sum + f.amount, 0);

          const totalPending = fees
            .filter((f) => f.status !== 'paid')
            .reduce((sum, f) => sum + f.amount, 0);

          const hasOverdue = fees.some((f) => f.status === 'overdue');

          return (
            <div
              key={child.id}
              className="border rounded-2xl overflow-hidden bg-card shadow-sm"
            >
              {/* CHILD HEADER */}
              <div className="p-6 border-b bg-muted/30">
                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {child.name.charAt(0)}
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold">
                      {child.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {batch?.name}
                    </p>
                  </div>

                </div>
              </div>

              {/* SUMMARY */}
              <div className="grid sm:grid-cols-3 gap-4 p-6 border-b">

                <div className="bg-green-100 rounded-2xl p-5 border border-green-200">
                  <p className="text-sm text-muted-foreground mb-1">
                    Total Paid
                  </p>
                  <p className="text-2xl font-bold text-green-700">
                    ₹{totalPaid.toLocaleString()}
                  </p>
                </div>

                <div
                  className={`rounded-2xl p-5 border ${
                    totalPending > 0
                      ? 'bg-yellow-100 border-yellow-200'
                      : 'bg-muted/40 border-border'
                  }`}
                >
                  <p className="text-sm text-muted-foreground mb-1">
                    Pending
                  </p>
                  <p
                    className={`text-2xl font-bold ${
                      totalPending > 0
                        ? 'text-yellow-600'
                        : 'text-foreground'
                    }`}
                  >
                    ₹{totalPending.toLocaleString()}
                  </p>
                </div>

                {hasOverdue && (
                  <div className="bg-red-100 rounded-2xl p-5 border border-red-200 flex items-center gap-4">
                    <AlertCircle className="h-10 w-10 text-red-600" />
                    <div>
                      <p className="font-semibold text-red-600">
                        Overdue
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Action needed
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* FEE HISTORY */}
              <div className="p-6">
                <h3 className="font-semibold mb-5 flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-primary" />
                  Fee History
                </h3>

                <div className="space-y-3">
                  {fees.map((fee) => (
                    <div
                      key={fee.id}
                      className="flex items-center justify-between bg-muted/40 rounded-2xl p-5 hover:bg-muted/60 transition"
                    >
                      <div className="flex items-center gap-4">

                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>

                        <div>
                          <p className="font-medium">
                            {fee.month}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Due:{' '}
                            {new Date(fee.dueDate).toLocaleDateString(
                              'en-IN',
                              {
                                day: 'numeric',
                                month: 'short',
                              }
                            )}
                          </p>
                        </div>

                      </div>

                      <div className="text-right flex items-center gap-4">
                        <div>
                          <p className="font-semibold text-lg">
                            ₹{fee.amount.toLocaleString()}
                          </p>

                          {fee.paidDate && (
                            <p className="text-xs text-muted-foreground">
                              Paid:{' '}
                              {new Date(
                                fee.paidDate
                              ).toLocaleDateString('en-IN')}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <StatusBadge status={fee.status} />

                          {fee.status !== 'paid' && (
                            <Button
                              size="sm"
                              className="rounded-xl bg-primary text-primary-foreground"
                              onClick={() => handlePayNow(fee)}
                            >
                              Pay Now
                            </Button>
                          )}
                        </div>

                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* PAYMENT DIALOG */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Process Payment</DialogTitle>
            <DialogDescription>
              Complete your fee payment securely
            </DialogDescription>
          </DialogHeader>
          {selectedFee && (
            <div className="space-y-4">
              <div className="bg-muted/40 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Amount Due</p>
                <p className="text-3xl font-bold">₹{selectedFee.amount.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground mt-2">For: {selectedFee.month}</p>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Select Payment Method</label>
                <select className="w-full px-3 py-2 rounded-lg border bg-background">
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Net Banking</option>
                  <option>UPI</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Card/Account Number</label>
                <Input placeholder="Enter your payment details" type="password" />
              </div>

              <DialogFooter>
                <Button 
                  variant="outline"
                  onClick={() => setIsPaymentDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="rounded-xl bg-primary text-primary-foreground"
                  onClick={handleProcessPayment}
                >
                  Pay ₹{selectedFee.amount.toLocaleString()}
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default ParentFees;
