import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

// GET /api/interest-logs
export async function GET(request: NextRequest) {
  try {
    const { data: logs, error } = await supabaseServer
      .from('interest_logs')
      .select('*')
      .order('calculation_date', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ logs });
  } catch (error) {
    console.error('Error fetching interest logs:', error);
    return NextResponse.json({ error: "Failed to fetch interest logs" }, { status: 500 });
  }
}

// POST /api/interest-logs
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { data: log, error } = await supabaseServer
      .from('interest_logs')
      .insert([{
        loan_id: body.loanId,
        calculation_date: body.calculationDate,
        interest_amount: body.interestAmount,
        principal_balance: body.principalBalance,
        interest_rate: body.interestRate,
        days_accrued: body.daysAccrued
      }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ message: "Interest log created", log }, { status: 201 });
  } catch (error) {
    console.error('Error creating interest log:', error);
    return NextResponse.json({ error: "Failed to create interest log" }, { status: 500 });
  }
}
