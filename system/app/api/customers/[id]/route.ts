
import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";


// GET /api/customers/[id]
export async function GET(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;
    const { data: customer, error } = await supabaseServer
      .from('customers')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !customer) {
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });
    }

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

    return NextResponse.json({ customer: mappedCustomer });
  } catch (error) {
    console.error('Error fetching customer:', error);
    return NextResponse.json({ error: "Failed to fetch customer" }, { status: 500 });
  }
}


// PUT /api/customers/[id]
export async function PUT(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;
    const body = await request.json();
    
    const { data: customer, error } = await supabaseServer
      .from('customers')
      .update({
        first_name: body.firstName,
        last_name: body.lastName,
        email: body.email,
        phone: body.phone,
        address: body.address,
        city: body.city,
        state: body.state,
        zip_code: body.zipCode,
        status: body.status,
        notes: body.notes
      })
      .eq('id', id)
      .select()
      .single();

    if (error || !customer) {
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });
    }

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

    return NextResponse.json({ message: "Customer updated", customer: mappedCustomer });
  } catch (error) {
    console.error('Error updating customer:', error);
    return NextResponse.json({ error: "Failed to update customer" }, { status: 500 });
  }
}


// DELETE /api/customers/[id]
export async function DELETE(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;
    const { error } = await supabaseServer
      .from('customers')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return NextResponse.json({ message: "Customer deleted", id });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete customer" }, { status: 500 });
  }
}
