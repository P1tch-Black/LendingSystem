-- JFANI Loan Management System - Supabase Database Schema
-- Run this in Supabase SQL Editor to create all required tables

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Customers table
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(50),
  zip_code VARCHAR(20),
  status VARCHAR(20) DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  notes TEXT,
  created_date TIMESTAMPTZ DEFAULT NOW(),
  updated_date TIMESTAMPTZ DEFAULT NOW()
);

-- Loans table
CREATE TABLE IF NOT EXISTS loans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  principal_amount DECIMAL(15, 2) NOT NULL,
  interest_rate DECIMAL(5, 2) NOT NULL,
  loan_term_months INTEGER NOT NULL,
  start_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'Active' CHECK (status IN ('Active', 'Paid Off', 'Default')),
  monthly_payment DECIMAL(15, 2) NOT NULL,
  balance DECIMAL(15, 2) NOT NULL,
  next_payment_date DATE,
  notes TEXT,
  created_date TIMESTAMPTZ DEFAULT NOW(),
  updated_date TIMESTAMPTZ DEFAULT NOW()
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  loan_id UUID NOT NULL REFERENCES loans(id) ON DELETE CASCADE,
  amount DECIMAL(15, 2) NOT NULL,
  payment_date DATE NOT NULL,
  payment_method VARCHAR(50),
  principal_paid DECIMAL(15, 2) NOT NULL,
  interest_paid DECIMAL(15, 2) NOT NULL,
  notes TEXT,
  created_date TIMESTAMPTZ DEFAULT NOW()
);

-- Loan Adjustments table
CREATE TABLE IF NOT EXISTS loan_adjustments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  loan_id UUID NOT NULL REFERENCES loans(id) ON DELETE CASCADE,
  adjustment_type VARCHAR(50) NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  reason TEXT,
  adjustment_date DATE NOT NULL,
  created_date TIMESTAMPTZ DEFAULT NOW()
);

-- Interest Logs table
CREATE TABLE IF NOT EXISTS interest_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  loan_id UUID NOT NULL REFERENCES loans(id) ON DELETE CASCADE,
  interest_amount DECIMAL(15, 2) NOT NULL,
  calculation_date DATE NOT NULL,
  created_date TIMESTAMPTZ DEFAULT NOW()
);

-- Loan Attachments table (for file metadata - actual files stored in Supabase Storage)
CREATE TABLE IF NOT EXISTS loan_attachments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  loan_id UUID NOT NULL REFERENCES loans(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  file_type VARCHAR(100),
  file_size INTEGER,
  uploaded_date TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_loans_customer_id ON loans(customer_id);
CREATE INDEX IF NOT EXISTS idx_payments_loan_id ON payments(loan_id);
CREATE INDEX IF NOT EXISTS idx_loan_adjustments_loan_id ON loan_adjustments(loan_id);
CREATE INDEX IF NOT EXISTS idx_interest_logs_loan_id ON interest_logs(loan_id);
CREATE INDEX IF NOT EXISTS idx_loan_attachments_loan_id ON loan_attachments(loan_id);
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);

-- Enable Row Level Security (RLS)
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE loans ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE loan_adjustments ENABLE ROW LEVEL SECURITY;
ALTER TABLE interest_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE loan_attachments ENABLE ROW LEVEL SECURITY;

-- RLS Policies (Allow authenticated users to access all data)
-- For production, you should implement more granular policies

-- Drop existing policies if they exist, then create new ones
-- Customers policies
DROP POLICY IF EXISTS "Allow authenticated users to read customers" ON customers;
DROP POLICY IF EXISTS "Allow authenticated users to insert customers" ON customers;
DROP POLICY IF EXISTS "Allow authenticated users to update customers" ON customers;
DROP POLICY IF EXISTS "Allow authenticated users to delete customers" ON customers;

CREATE POLICY "Allow authenticated users to read customers" ON customers
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to insert customers" ON customers
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to update customers" ON customers
  FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to delete customers" ON customers
  FOR DELETE USING (auth.role() = 'authenticated');

-- Loans policies
DROP POLICY IF EXISTS "Allow authenticated users to read loans" ON loans;
DROP POLICY IF EXISTS "Allow authenticated users to insert loans" ON loans;
DROP POLICY IF EXISTS "Allow authenticated users to update loans" ON loans;
DROP POLICY IF EXISTS "Allow authenticated users to delete loans" ON loans;

CREATE POLICY "Allow authenticated users to read loans" ON loans
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to insert loans" ON loans
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to update loans" ON loans
  FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to delete loans" ON loans
  FOR DELETE USING (auth.role() = 'authenticated');

-- Payments policies
DROP POLICY IF EXISTS "Allow authenticated users to read payments" ON payments;
DROP POLICY IF EXISTS "Allow authenticated users to insert payments" ON payments;
DROP POLICY IF EXISTS "Allow authenticated users to update payments" ON payments;
DROP POLICY IF EXISTS "Allow authenticated users to delete payments" ON payments;

CREATE POLICY "Allow authenticated users to read payments" ON payments
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to insert payments" ON payments
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to update payments" ON payments
  FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to delete payments" ON payments
  FOR DELETE USING (auth.role() = 'authenticated');

-- Loan Adjustments policies
DROP POLICY IF EXISTS "Allow authenticated users to read loan_adjustments" ON loan_adjustments;
DROP POLICY IF EXISTS "Allow authenticated users to insert loan_adjustments" ON loan_adjustments;
DROP POLICY IF EXISTS "Allow authenticated users to update loan_adjustments" ON loan_adjustments;
DROP POLICY IF EXISTS "Allow authenticated users to delete loan_adjustments" ON loan_adjustments;

CREATE POLICY "Allow authenticated users to read loan_adjustments" ON loan_adjustments
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to insert loan_adjustments" ON loan_adjustments
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to update loan_adjustments" ON loan_adjustments
  FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to delete loan_adjustments" ON loan_adjustments
  FOR DELETE USING (auth.role() = 'authenticated');

-- Interest Logs policies
DROP POLICY IF EXISTS "Allow authenticated users to read interest_logs" ON interest_logs;
DROP POLICY IF EXISTS "Allow authenticated users to insert interest_logs" ON interest_logs;
DROP POLICY IF EXISTS "Allow authenticated users to update interest_logs" ON interest_logs;
DROP POLICY IF EXISTS "Allow authenticated users to delete interest_logs" ON interest_logs;

CREATE POLICY "Allow authenticated users to read interest_logs" ON interest_logs
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to insert interest_logs" ON interest_logs
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to update interest_logs" ON interest_logs
  FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to delete interest_logs" ON interest_logs
  FOR DELETE USING (auth.role() = 'authenticated');

-- Loan Attachments policies
DROP POLICY IF EXISTS "Allow authenticated users to read loan_attachments" ON loan_attachments;
DROP POLICY IF EXISTS "Allow authenticated users to insert loan_attachments" ON loan_attachments;
DROP POLICY IF EXISTS "Allow authenticated users to update loan_attachments" ON loan_attachments;
DROP POLICY IF EXISTS "Allow authenticated users to delete loan_attachments" ON loan_attachments;

CREATE POLICY "Allow authenticated users to read loan_attachments" ON loan_attachments
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to insert loan_attachments" ON loan_attachments
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to update loan_attachments" ON loan_attachments
  FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to delete loan_attachments" ON loan_attachments
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create a storage bucket for loan attachments
INSERT INTO storage.buckets (id, name, public)
VALUES ('loan-documents', 'loan-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for loan documents
DROP POLICY IF EXISTS "Authenticated users can upload loan documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can view loan documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete loan documents" ON storage.objects;

CREATE POLICY "Authenticated users can upload loan documents"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'loan-documents' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view loan documents"
ON storage.objects FOR SELECT
USING (bucket_id = 'loan-documents' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete loan documents"
ON storage.objects FOR DELETE
USING (bucket_id = 'loan-documents' AND auth.role() = 'authenticated');
