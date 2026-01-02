import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

// GET /api/loans
export async function GET(request: NextRequest) {
  try {
    const { data: loans, error } = await supabaseServer
      .from('loans')
      .select('*, customers(first_name, last_name)')
      .order('created_date', { ascending: false });

    if (error) throw error;

    // Map database fields to match frontend expectations
    const mappedLoans = loans.map((loan: any) => ({
      id: loan.id,
      customerId: loan.customer_id,
      principalAmount: loan.principal_amount,
      interestRate: loan.interest_rate,
      termMonths: loan.loan_term_months,
      startDate: loan.start_date,
      status: loan.status,
      monthlyPayment: loan.monthly_payment,
      remainingBalance: loan.balance,
      createdAt: loan.created_date,
      updatedAt: loan.updated_date,
      customers: loan.customers
    }));

    return NextResponse.json({ loans: mappedLoans });
  } catch (error) {
    console.error('Error fetching loans:', error);
    return NextResponse.json({ error: "Failed to fetch loans" }, { status: 500 });
  }
}

// POST /api/loans
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { data: loan, error } = await supabaseServer
      .from('loans')
      .insert([{
        customer_id: body.customerId,
        principal_amount: body.principalAmount,
        interest_rate: body.interestRate,
        loan_term_months: body.termMonths,
        start_date: body.startDate,
        status: body.status || 'Active',
        monthly_payment: body.monthlyPayment,
        balance: body.remainingBalance || body.principalAmount
      }])
      .select()
      .single();

    if (error) throw error;

    // Map database fields to match frontend expectations  
    const mappedLoan = {
      id: loan.id,
      customerId: loan.customer_id,
      principalAmount: loan.principal_amount,
      interestRate: loan.interest_rate,
      termMonths: loan.loan_term_months,
      startDate: loan.start_date,
      status: loan.status,
      monthlyPayment: loan.monthly_payment,
      remainingBalance: loan.balance,
      createdAt: loan.created_date,
      updatedAt: loan.updated_date,
    };

    return NextResponse.json({ message: "Loan created", loan: mappedLoan }, { status: 201 });
  } catch (error) {
    console.error('Error creating loan:', error);
    return NextResponse.json({ error: "Failed to create loan" }, { status: 500 });
  }
}
