import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

// GET /api/loans/[id]
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { data: loan, error } = await supabaseServer
      .from('loans')
      .select('*, customers(first_name, last_name, email)')
      .eq('id', id)
      .single();

    if (error || !loan) {
      return NextResponse.json({ error: "Loan not found" }, { status: 404 });
    }
    return NextResponse.json({ loan });
  } catch (error) {
    console.error('Error fetching loan:', error);
    return NextResponse.json({ error: "Failed to fetch loan" }, { status: 500 });
  }
}

// PUT /api/loans/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    
    const { data: loan, error } = await supabaseServer
      .from('loans')
      .update({
        customer_id: body.customerId,
        principal_amount: body.principalAmount,
        interest_rate: body.interestRate,
        loan_term_months: body.termMonths,
        start_date: body.startDate,
        status: body.status,
        monthly_payment: body.monthlyPayment,
        balance: body.remainingBalance
      })
      .eq('id', id)
      .select()
      .single();

    if (error || !loan) {
      return NextResponse.json({ error: "Loan not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Loan updated", loan });
  } catch (error) {
    console.error('Error updating loan:', error);
    return NextResponse.json({ error: "Failed to update loan" }, { status: 500 });
  }
}

// DELETE /api/loans/[id]
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { error } = await supabaseServer
      .from('loans')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ message: "Loan deleted", id });
  } catch (error) {
    console.error('Error deleting loan:', error);
    return NextResponse.json({ error: "Failed to delete loan" }, { status: 500 });
  }
}
