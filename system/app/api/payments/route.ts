import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

// GET /api/payments
export async function GET(request: NextRequest) {
  try {
    const { data: payments, error } = await supabaseServer
      .from('payments')
      .select('*')
      .order('payment_date', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ payments });
  } catch (error) {
    console.error('Error fetching payments:', error);
    return NextResponse.json({ error: "Failed to fetch payments" }, { status: 500 });
  }
}

// POST /api/payments
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { data: payment, error } = await supabaseServer
      .from('payments')
      .insert([{
        loan_id: body.loanId,
        amount: body.amount,
        payment_date: body.paymentDate,
        payment_method: body.paymentMethod,
        principal_paid: body.principalPaid,
        interest_paid: body.interestPaid,
        notes: body.notes
      }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ message: "Payment created", payment }, { status: 201 });
  } catch (error) {
    console.error('Error creating payment:', error);
    return NextResponse.json({ error: "Failed to create payment" }, { status: 500 });
  }
}
