import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Database types
export type Customer = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  status: 'Active' | 'Inactive';
  created_date: string;
  notes?: string;
};

export type Loan = {
  id: string;
  customer_id: string;
  principal_amount: number;
  interest_rate: number;
  loan_term_months: number;
  start_date: string;
  status: 'Active' | 'Paid Off' | 'Default';
  monthly_payment: number;
  balance: number;
  next_payment_date: string;
  created_date: string;
  notes?: string;
};

export type Payment = {
  id: string;
  loan_id: string;
  amount: number;
  payment_date: string;
  payment_method: string;
  principal_paid: number;
  interest_paid: number;
  notes?: string;
  created_date: string;
};

export type LoanAdjustment = {
  id: string;
  loan_id: string;
  adjustment_type: string;
  amount: number;
  reason: string;
  adjustment_date: string;
  created_date: string;
};

export type InterestLog = {
  id: string;
  loan_id: string;
  interest_amount: number;
  calculation_date: string;
  created_date: string;
};

export type LoanAttachment = {
  id: string;
  loan_id: string;
  file_name: string;
  file_url: string;
  file_type: string;
  file_size: number;
  uploaded_date: string;
};
