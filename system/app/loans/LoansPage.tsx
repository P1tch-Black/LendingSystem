"use client";

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import LoanForm from "@/components/loans/LoanForm";
import type { Loan, Customer } from "@/types";

export default function LoansPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const queryClient = useQueryClient();

  const { data: loansData = { loans: [] }, isLoading: loansLoading } = useQuery({
    queryKey: ['loans'],
    queryFn: async () => {
      const res = await fetch('/api/loans');
      if (!res.ok) throw new Error('Failed to fetch loans');
      return res.json();
    },
  });

  const { data: customersData = { customers: [] } } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await fetch('/api/customers');
      if (!res.ok) throw new Error('Failed to fetch customers');
      return res.json();
    },
  });

  const loans = loansData.loans || [];
  const customers = customersData.customers || [];

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/loans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create loan');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loans'] });
      setShowDialog(false);
      setSelectedLoan(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await fetch(`/api/loans/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to update loan');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loans'] });
      setShowDialog(false);
      setSelectedLoan(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/loans/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete loan');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loans'] });
    },
  });

  const handleSubmit = (data: any) => {
    if (selectedLoan) {
      updateMutation.mutate({ id: selectedLoan.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (loan: Loan) => {
    setSelectedLoan(loan);
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this loan?')) {
      deleteMutation.mutate(id);
    }
  };

  const getCustomerName = (customerId: string) => {
    const customer = customers.find((c: Customer) => c.id === customerId);
    return customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown';
  };

  const filteredLoans = loans.filter((loan: Loan) => {
    const customerName = getCustomerName(loan.customerId);
    return customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           loan.id.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-orange-100 text-orange-700';
      case 'Paid': return 'bg-green-100 text-green-700';
      case 'Defaulted': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="px-6 py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Loans</h1>
          <p className="text-gray-600 mt-1">Manage all customer loans</p>
        </div>
        <Button
          onClick={() => {
            setSelectedLoan(null);
            setShowDialog(true);
          }}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Loan
        </Button>
      </div>

      <Card className="shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search loans by customer name or loan ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          {loansLoading ? (
            <div className="p-8 text-center text-gray-500">Loading loans...</div>
          ) : filteredLoans.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              {searchTerm ? 'No loans found matching your search' : 'No loans yet. Click "Create Loan" to get started.'}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-900">Customer</TableHead>
                  <TableHead className="text-gray-900">Principal</TableHead>
                  <TableHead className="text-gray-900">Interest Rate</TableHead>
                  <TableHead className="text-gray-900">Term</TableHead>
                  <TableHead className="text-gray-900">Start Date</TableHead>
                  <TableHead className="text-gray-900">Status</TableHead>
                  <TableHead className="text-gray-900 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLoans.map((loan: Loan) => (
                  <TableRow key={loan.id}>
                    <TableCell className="font-medium text-gray-900">
                      {getCustomerName(loan.customerId)}
                    </TableCell>
                    <TableCell className="text-gray-900">
                      ${loan.principalAmount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-gray-900">{loan.interestRate}%</TableCell>
                    <TableCell className="text-gray-900">{loan.termMonths} months</TableCell>
                    <TableCell className="text-gray-900">
                      {format(new Date(loan.startDate), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(loan.status)}`}>
                        {loan.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Link href={`/loans/${loan.id}`}>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(loan)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(loan.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </Card>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedLoan ? 'Edit Loan' : 'Create New Loan'}
            </DialogTitle>
          </DialogHeader>
          <LoanForm
            loan={selectedLoan || undefined}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowDialog(false);
              setSelectedLoan(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
