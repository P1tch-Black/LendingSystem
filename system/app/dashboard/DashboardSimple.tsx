"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { UserPlus, Plus, TrendingUp, RefreshCw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth/AuthContext";
import type { Customer, Loan } from "@/types";

export default function Dashboard() {
  const { currentUser } = useAuth();

  const { data: customersData = { customers: [] }, isLoading: customersLoading, error: customersError, refetch: refetchCustomers } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await fetch('/api/customers');
      if (!res.ok) throw new Error('Failed to fetch customers');
      return res.json();
    },
  });

  const { data: loansData = { loans: [] }, isLoading: loansLoading, error: loansError, refetch: refetchLoans } = useQuery({
    queryKey: ['loans'],
    queryFn: async () => {
      const res = await fetch('/api/loans');
      if (!res.ok) throw new Error('Failed to fetch loans');
      return res.json();
    },
  });

  const handleRefresh = () => {
    refetchCustomers();
    refetchLoans();
  };

  // Ensure data is always an array
  const customersArray = customersData.customers || [];
  const loansArray = loansData.loans || [];
  const activeLoans = loansArray.filter((loan: Loan) => loan.status === 'Active');
  const paidLoans = loansArray.filter((loan: Loan) => loan.status === 'Paid Off');

  const totalLoanAmount = loansArray.reduce((sum: number, loan: Loan) => sum + loan.principalAmount, 0);

  if (customersLoading || loansLoading) {
    return (
      <div className="px-6 py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-600 mt-1">Loading your dashboard...</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-6 bg-white shadow-sm animate-pulse">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (customersError || loansError) {
    return (
      <div className="px-6 py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-red-600 mt-1">Error loading dashboard data. Please refresh the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, {currentUser?.firstName}!</h1>
            <p className="text-gray-600 mt-1">Here's what's happening with your loan portfolio today.</p>
          </div>
          <Button onClick={handleRefresh} variant="outline" className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{customersArray.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Loans</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{loansArray.length}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
              <Plus className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Loans</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{activeLoans.length}</p>
            </div>
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed Loans</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{paidLoans.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 shadow-sm bg-white">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Total Loan Portfolio Value</h2>
          <p className="text-4xl font-bold text-emerald-600">
            ${totalLoanAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-gray-600 mt-2 text-sm">Total principal amount across all loans</p>
        </Card>

        <Card className="p-6 shadow-sm bg-white">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Total Payments Collected (Active Loans)</h2>
          <p className="text-4xl font-bold text-green-600">$0.00</p>
          <p className="text-gray-600 mt-2 text-sm">Total payments received on active loans</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 shadow-sm bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-900">FY Total Interest</h2>
            <p className="text-xs text-gray-600">From closed loans (2025)</p>
          </div>
          <p className="text-4xl font-bold text-purple-600">$0.00</p>
          <p className="text-sm text-gray-600 mt-2">Total interest & fees paid on 0 closed loans</p>
        </Card>

        <Card className="p-6 shadow-sm bg-gradient-to-br from-teal-50 to-emerald-50 border-teal-200">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-900">FY Closed Loaned Total</h2>
            <p className="text-xs text-gray-600">Principal from closed loans (2025)</p>
          </div>
          <p className="text-4xl font-bold text-teal-600">$0.00</p>
          <p className="text-sm text-gray-600 mt-2">Total principal from 0 closed loans this year</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Recent Customers</h2>
              <Link href="/customers">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
          </div>
          <div className="p-6">
            {customersArray.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No customers yet</p>
            ) : (
              <div className="space-y-4">
                {customersArray.slice(0, 5).map((customer: Customer) => (
                  <Link
                    key={customer.id}
                    href={`/customers/${customer.id}`}
                    className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{customer.firstName} {customer.lastName}</p>
                      <p className="text-sm text-gray-600">{customer.email}</p>
                    </div>
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                      Active
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </Card>

        <Card className="shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Recent Loans</h2>
              <Link href="/loans">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
          </div>
          <div className="p-6">
            {loansArray.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No loans yet</p>
            ) : (
              <div className="space-y-4">
                {loansArray.slice(0, 5).map((loan: Loan) => (
                  <Link
                    key={loan.id}
                    href={`/loans/${loan.id}`}
                    className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">Loan #{loan.id.slice(0, 8)}</p>
                      <p className="text-sm text-gray-600">
                        ${loan.principalAmount.toLocaleString()} • {loan.interestRate}% • {loan.termMonths} months
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      loan.status === 'Active' ? 'bg-orange-100 text-orange-700' :
                      loan.status === 'Paid Off' ? 'bg-green-100 text-green-700' :
                      loan.status === 'Default' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {loan.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
