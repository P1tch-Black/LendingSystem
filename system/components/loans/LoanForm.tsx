"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loan, Customer } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { AlertCircle, Calendar } from "lucide-react";

interface LoanFormProps {
  loan?: Loan;
  customerId?: string;
  onSubmit: (data: Partial<Loan>) => void;
  onCancel: () => void;
}

interface LoanFormData {
  loanId: string;
  customerId: string;
  loanAmount: number;
  monthlyInterestRate: number;
  termMonths: number;
  startDate: string;
  monthlyFee: number;
  lateFee: number;
  originationFee: number;
}

export default function LoanForm({ loan, customerId, onSubmit, onCancel }: LoanFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<LoanFormData>({
    loanId: `LN-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
    customerId: customerId || '',
    loanAmount: loan?.principalAmount || 0,
    monthlyInterestRate: loan?.interestRate || 0,
    termMonths: loan?.termMonths || 0,
    startDate: loan?.startDate ? new Date(loan.startDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    monthlyFee: 0,
    lateFee: 0,
    originationFee: 0,
  });

  // Fetch customers for the dropdown
  const { data: customersData = { customers: [] } } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await fetch('/api/customers');
      if (!res.ok) throw new Error('Failed to fetch customers');
      return res.json();
    },
  });

  const customers = customersData.customers || [];

  // Calculate loan details
  const calculateLoanDetails = () => {
    const principal = formData.loanAmount;
    const monthlyRate = formData.monthlyInterestRate / 100;
    const term = formData.termMonths;

    if (principal <= 0 || monthlyRate < 0 || term <= 0) {
      return {
        principalAmount: 0,
        initialInterestDue: 0,
        startingBalance: 0,
        monthlyPaymentEstimate: 0,
      };
    }

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
    const initialInterest = principal * monthlyRate;
    
    return {
      principalAmount: principal,
      initialInterestDue: initialInterest,
      startingBalance: principal,
      monthlyPaymentEstimate: isNaN(monthlyPayment) ? 0 : monthlyPayment,
    };
  };

  const loanDetails = calculateLoanDetails();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const data = {
        customerId: formData.customerId,
        principalAmount: formData.loanAmount,
        interestRate: formData.monthlyInterestRate,
        termMonths: formData.termMonths,
        startDate: new Date(formData.startDate),
        status: "Active" as const,
        monthlyPayment: loanDetails.monthlyPaymentEstimate,
        remainingBalance: formData.loanAmount,
      };
      await onSubmit(data);
    } catch (error) {
      console.error('Error submitting loan form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (field: keyof LoanFormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Create New Loan</h2>
        </div>

        {/* Info Note */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <strong>Note:</strong> The origination fee field is for reference only. To apply fees to the loan balance, add them as adjustments after creating the loan.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="loanId" className="text-sm font-medium text-gray-700">
                Loan ID
              </Label>
              <Input
                type="text"
                id="loanId"
                value={formData.loanId}
                readOnly
                className="bg-gray-50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customer" className="text-sm font-medium text-gray-700">
                Customer <span className="text-red-500">*</span>
              </Label>
              <select
                id="customer"
                value={formData.customerId}
                onChange={(e) => updateFormData('customerId', e.target.value)}
                disabled={!!customerId}
                required
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select customer</option>
                {customers.map((customer: Customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.firstName} {customer.lastName}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="loanAmount" className="text-sm font-medium text-gray-700">
                Loan Amount ($) <span className="text-red-500">*</span>
              </Label>
              <Input
                type="number"
                id="loanAmount"
                step="0.01"
                min="0"
                value={formData.loanAmount === 0 ? '' : formData.loanAmount.toString()}
                onChange={(e) => updateFormData('loanAmount', parseFloat(e.target.value))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="monthlyInterestRate" className="text-sm font-medium text-gray-700">
                Monthly Interest Rate (%) <span className="text-red-500">*</span>
              </Label>
              <Input
                type="number"
                id="monthlyInterestRate"
                step="0.01"
                min="0"
                value={formData.monthlyInterestRate === 0 ? '' : formData.monthlyInterestRate.toString()}
                onChange={(e) => updateFormData('monthlyInterestRate', parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="termMonths" className="text-sm font-medium text-gray-700">
                Term (Months) <span className="text-red-500">*</span>
              </Label>
              <Input
                type="number"
                id="termMonths"
                min="1"
                value={formData.termMonths === 0 ? '' : formData.termMonths.toString()}
                onChange={(e) => updateFormData('termMonths', parseInt(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm font-medium text-gray-700">
                Start Date <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  type="date"
                  id="startDate"
                  value={formData.startDate}
                  onChange={(e) => updateFormData('startDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
                <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Recurring Fees Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Recurring Fees (Applied per payment cycle)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="monthlyFee" className="text-sm font-medium text-gray-700">
                  Monthly Fee ($)
                </Label>
                <Input
                  type="number"
                  id="monthlyFee"
                  step="0.01"
                  min="0"
                  value={formData.monthlyFee === 0 ? '' : formData.monthlyFee.toString()}
                  onChange={(e) => updateFormData('monthlyFee', parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lateFee" className="text-sm font-medium text-gray-700">
                  Late Fee ($)
                </Label>
                <Input
                  type="number"
                  id="lateFee"
                  step="0.01"
                  min="0"
                value={formData.lateFee === 0 ? '' : formData.lateFee.toString()}
                onChange={(e) => updateFormData('lateFee', parseFloat(e.target.value) || 0)}
                />
              </div>
            </div>
          </div>

          {/* Reference Only Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Reference Only (Not auto-applied)</h3>
            <div className="space-y-2">
              <Label htmlFor="originationFee" className="text-sm font-medium text-gray-700">
                Origination Fee ($) - Reference Only
              </Label>
              <Input
                type="number"
                id="originationFee"
                step="0.01"
                min="0"
                value={formData.originationFee === 0 ? '' : formData.originationFee.toString()}
                onChange={(e) => updateFormData('originationFee', parseFloat(e.target.value) || 0)}
              />
            </div>
            <p className="text-sm text-gray-600">
              This fee is stored for reference but must be added manually as an adjustment to affect the balance.
            </p>
          </div>

          {/* Initial Loan Details Section */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-emerald-800 mb-4">Initial Loan Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="text-sm font-medium text-emerald-700">Principal Amount:</div>
                <div className="text-lg font-semibold text-emerald-900">
                  ${loanDetails.principalAmount.toFixed(2)}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-sm font-medium text-emerald-700">Initial Interest Due:</div>
                <div className="text-lg font-semibold text-emerald-900">
                  ${loanDetails.initialInterestDue.toFixed(2)}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-sm font-medium text-emerald-700">Starting Balance:</div>
                <div className="text-lg font-semibold text-emerald-900">
                  ${loanDetails.startingBalance.toFixed(2)}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-sm font-medium text-emerald-700">Monthly Payment Estimate:</div>
                <div className="text-lg font-semibold text-emerald-900">
                  ${loanDetails.monthlyPaymentEstimate.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !formData.customerId || formData.loanAmount <= 0 || formData.termMonths <= 0 || !formData.startDate}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating...
                </>
              ) : (
                <>
                  Create Loan
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </Card>
  );
}
