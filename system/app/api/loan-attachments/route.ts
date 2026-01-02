import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

// GET /api/loan-attachments
export async function GET(request: NextRequest) {
  try {
    const { data: attachments, error } = await supabaseServer
      .from('loan_attachments')
      .select('*')
      .order('uploaded_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ attachments });
  } catch (error) {
    console.error('Error fetching attachments:', error);
    return NextResponse.json({ error: "Failed to fetch attachments" }, { status: 500 });
  }
}

// POST /api/loan-attachments
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    // TODO: Implement file upload to Supabase Storage
    // For now, just create the metadata
    
    const { data: attachment, error } = await supabaseServer
      .from('loan_attachments')
      .insert([{
        loan_id: formData.get("loan_id") as string,
        file_name: formData.get("filename") as string,
        file_url: formData.get("file_url") as string || "/temp/file.pdf",
        file_type: formData.get("file_type") as string || "application/pdf",
        file_size: parseInt(formData.get("file_size") as string || "0"),
        description: formData.get("description") as string,
        uploaded_by: formData.get("uploaded_by") as string
      }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ message: "Attachment uploaded", attachment }, { status: 201 });
  } catch (error) {
    console.error('Error uploading attachment:', error);
    return NextResponse.json({ error: "Failed to upload attachment" }, { status: 500 });
  }
}