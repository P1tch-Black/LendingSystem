import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

// GET /api/loan-adjustments
export async function GET(request: NextRequest) {
  try {
    const { data: adjustments, error } = await supabaseServer
      .from('loan_adjustments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ adjustments });
  } catch (error) {
    console.error('Error fetching adjustments:', error);
    return NextResponse.json({ error: "Failed to fetch adjustments" }, { status: 500 });
  }
}

// POST /api/loan-adjustments
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { data: adjustment, error } = await supabaseServer
      .from('loan_adjustments')
      .insert([{
        loan_id: body.loanId,
        adjustment_type: body.adjustmentType,
        amount: body.amount,
        reason: body.reason,
        effective_date: body.effectiveDate,
        created_by: body.createdBy
      }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ message: "Adjustment created", adjustment }, { status: 201 });
  } catch (error) {
    console.error('Error creating adjustment:', error);
    return NextResponse.json({ error: "Failed to create adjustment" }, { status: 500 });
  }
}
