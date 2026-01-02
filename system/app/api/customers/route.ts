import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

// GET /api/customers
export async function GET(request: NextRequest) {
  try {
    const { data: customers, error } = await supabaseServer
      .from('customers')
      .select('*')
      .order('created_date', { ascending: false });

    if (error) throw error;

    // Map database fields to match frontend expectations
    const mappedCustomers = customers.map((customer: any) => ({
      id: customer.id,
      firstName: customer.first_name,
      lastName: customer.last_name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      state: customer.state,
      zipCode: customer.zip_code,
      status: customer.status,
      notes: customer.notes,
      createdAt: customer.created_date,
      updatedAt: customer.updated_date,
    }));

    return NextResponse.json({ customers: mappedCustomers });
  } catch (error) {
    console.error('Error fetching customers:', error);
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 });
  }
}

// POST /api/customers
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { data: customer, error } = await supabaseServer
      .from('customers')
      .insert([{
        first_name: body.firstName,
        last_name: body.lastName,
        email: body.email,
        phone: body.phone,
        address: body.address,
        city: body.city,
        state: body.state,
        zip_code: body.zipCode,
        status: body.status || 'Active',
        notes: body.notes
      }])
      .select()
      .single();

    if (error) throw error;

    // Map database fields to match frontend expectations
    const mappedCustomer = {
      id: customer.id,
      firstName: customer.first_name,
      lastName: customer.last_name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      state: customer.state,
      zipCode: customer.zip_code,
      status: customer.status,
      notes: customer.notes,
      createdAt: customer.created_date,
      updatedAt: customer.updated_date,
    };

    return NextResponse.json({ message: "Customer created", customer: mappedCustomer }, { status: 201 });
  } catch (error) {
    console.error('Error creating customer:', error);
    return NextResponse.json({ error: "Failed to create customer" }, { status: 500 });
  }
}
