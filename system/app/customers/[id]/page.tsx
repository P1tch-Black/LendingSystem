"use client";

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowLeft, Mail, Phone, Plus, Eye } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import LoanForm from "@/components/loans/LoanForm";
import DashboardLayout from "@/components/layout/DashboardLayout";
import AuthGuard from "@/components/auth/AuthGuard";

export default function CustomerDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const customerId = params.id;
  const [showLoanDialog, setShowLoanDialog] = useState(false);

  const queryClient = useQueryClient();

  const { data: customer, isLoading } = useQuery({
    queryKey: ['customer', customerId],
    queryFn: async () => {
      const response = await fetch(`/api/customers/${customerId}`);
      if (!response.ok) throw new Error('Failed to fetch customer');
      const data = await response.json();
      return data.customer;
    },
  });

  const { data: loans } = useQuery({
    queryKey: ['loans'],
    queryFn: async () => {
      const response = await fetch('/api/loans');
      if (!response.ok) throw new Error('Failed to fetch loans');
      const data = await response.json();
      return data.loans || [];
    },
    initialData: [],
  });

  const { data: customers } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const response = await fetch('/api/customers');
      if (!response.ok) throw new Error('Failed to fetch customers');
      const data = await response.json();
      return data.customers || [];
    },
    initialData: [],
  });

  const createLoanMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/loans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to create loan');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loans'] });
      setShowLoanDialog(false);
    },
  });

  const customerLoans = loans.filter((loan: any) => loan.customer_id === customerId);

  if (isLoading) {
    return (
      <AuthGuard>
        <DashboardLayout>
          <div className="p-8 flex justify-center">
            <p className="text-gray-900">Loading customer details...</p>
          </div>
        </DashboardLayout>
      </AuthGuard>
    );
  }

  if (!customer) {
    return (
      <AuthGuard>
        <DashboardLayout>
          <div className="p-8 flex flex-col items-center gap-4">
            <p className="text-gray-900">Customer not found</p>
            <Button onClick={() => router.push('/customers')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Customers
            </Button>
          </div>
        </DashboardLayout>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="p-6 md:p-8 bg-gray-50 min-h-full">
          <div className="max-w-7xl mx-auto">
            <Button
              variant="outline"
              onClick={() => router.push('/customers')}
              className="mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Customers
            </Button>

            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1 shadow-sm">
                <CardHeader className="border-b border-gray-200">
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-3xl">
                        {customer.first_name?.[0]}{customer.last_name?.[0]}
                      </span>
                    </div>
                  </div>
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {customer.first_name} {customer.last_name}
                    </h2>
                    <span className={`inline-block mt-2 px-3 py-1 text-sm rounded-full ${
                      customer.status === 'Active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {customer.status}
                    </span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-gray-900">
                      <Mail className="w-5 h-5" />
                      <span className="text-sm">{customer.email}</span>
                    </div>
                    {customer.contact_number && (
                      <div className="flex items-center gap-3 text-gray-900">
                        <Phone className="w-5 h-5" />
                        <span className="text-sm">{customer.contact_number}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-xs text-gray-900">Member since</p>
                    <p className="text-sm font-medium text-gray-900">
                      {format(new Date(customer.created_date), 'MMMM d, yyyy')}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2 shadow-sm">
                <CardHeader className="border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Loans</CardTitle>
                      <p className="text-sm text-gray-900 mt-1">
                        {customerLoans.length} loan{customerLoans.length !== 1 ? 's' : ''} total
                      </p>
                    </div>
                    <Button
                      onClick={() => setShowLoanDialog(true)}
                      className="bg-emerald-600 hover:bg-emerald-700"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create Loan
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  {customerLoans.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-gray-900 mb-4">No loans yet for this customer</p>
                      <Button
                        onClick={() => setShowLoanDialog(true)}
                        variant="outline"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Create First Loan
                      </Button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50">
                            <TableHead>Loan ID</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Balance</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {customerLoans.map((loan: any) => (
                            <TableRow key={loan.id} className="hover:bg-gray-50">
                              <TableCell className="font-medium">{loan.loan_id}</TableCell>
                              <TableCell>${loan.loan_amount?.toLocaleString()}</TableCell>
                              <TableCell className="font-semibold">
                                ${loan.ending_balance?.toLocaleString() || '0.00'}
                              </TableCell>
                              <TableCell>
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  loan.status === 'Active' ? 'bg-orange-100 text-orange-700' :
                                  loan.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                  'bg-red-100 text-red-700'
                                }`}>
                                  {loan.status}
                                </span>
                              </TableCell>
                              <TableCell className="text-right">
                                <Link href={`/loans/${loan.id}`}>
                                  <Button variant="ghost" size="sm">
                                    <Eye className="w-4 h-4 mr-2" />
                                    View
                                  </Button>
                                </Link>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <Dialog open={showLoanDialog} onOpenChange={setShowLoanDialog}>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Loan for {customer.first_name} {customer.last_name}</DialogTitle>
                </DialogHeader>
                <LoanForm
                  loan={undefined}
                  customerId={customerId}
                  onSubmit={(data) => createLoanMutation.mutate({ ...data, customerId })}
                  onCancel={() => setShowLoanDialog(false)}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  );
}
