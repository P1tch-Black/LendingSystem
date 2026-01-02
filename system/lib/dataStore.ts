// Simple in-memory data store
// Replace this with a real database (Prisma, MongoDB, etc.) later

let customers: any[] = [];
let loans: any[] = [];
let payments: any[] = [];
let loanAdjustments: any[] = [];
let interestLogs: any[] = [];
let loanAttachments: any[] = [];

let customerIdCounter = 1;
let loanIdCounter = 1;
let paymentIdCounter = 1;
let adjustmentIdCounter = 1;
let logIdCounter = 1;
let attachmentIdCounter = 1;

// Customer operations
export const customerStore = {
  list: () => customers,
  get: (id: string) => customers.find(c => c.id === id),
  create: (data: any) => {
    const customer = { 
      ...data, 
      id: `cust_${customerIdCounter++}`,
      created_date: new Date().toISOString(),
      status: data.status || 'Active'
    };
    customers.push(customer);
    return customer;
  },
  update: (id: string, data: any) => {
    const index = customers.findIndex(c => c.id === id);
    if (index !== -1) {
      customers[index] = { ...customers[index], ...data };
      return customers[index];
    }
    return null;
  },
  delete: (id: string) => {
    customers = customers.filter(c => c.id !== id);
    return true;
  }
};

// Loan operations
export const loanStore = {
  list: () => loans,
  get: (id: string) => loans.find(l => l.id === id),
  create: (data: any) => {
    const loan = { 
      ...data, 
      id: `loan_${loanIdCounter++}`,
      loan_id: `LN${String(loanIdCounter).padStart(6, '0')}`,
      created_date: new Date().toISOString(),
      status: data.status || 'Active',
      ending_balance: data.loan_amount || 0
    };
    loans.push(loan);
    return loan;
  },
  update: (id: string, data: any) => {
    const index = loans.findIndex(l => l.id === id);
    if (index !== -1) {
      loans[index] = { ...loans[index], ...data };
      return loans[index];
    }
    return null;
  },
  delete: (id: string) => {
    loans = loans.filter(l => l.id !== id);
    return true;
  }
};

// Payment operations
export const paymentStore = {
  list: () => payments,
  get: (id: string) => payments.find(p => p.id === id),
  create: (data: any) => {
    const payment = { 
      ...data, 
      id: `pay_${paymentIdCounter++}`,
      payment_date: data.payment_date || new Date().toISOString()
    };
    payments.push(payment);
    return payment;
  },
  update: (id: string, data: any) => {
    const index = payments.findIndex(p => p.id === id);
    if (index !== -1) {
      payments[index] = { ...payments[index], ...data };
      return payments[index];
    }
    return null;
  },
  delete: (id: string) => {
    payments = payments.filter(p => p.id !== id);
    return true;
  }
};

// Adjustment operations
export const adjustmentStore = {
  list: () => loanAdjustments,
  create: (data: any) => {
    const adjustment = { 
      ...data, 
      id: `adj_${adjustmentIdCounter++}`,
      adjustment_date: data.adjustment_date || new Date().toISOString()
    };
    loanAdjustments.push(adjustment);
    return adjustment;
  }
};

// Interest log operations
export const interestLogStore = {
  list: () => interestLogs,
  create: (data: any) => {
    const log = { 
      ...data, 
      id: `log_${logIdCounter++}`,
      date_applied: data.date_applied || new Date().toISOString()
    };
    interestLogs.push(log);
    return log;
  }
};

// Attachment operations
export const attachmentStore = {
  list: () => loanAttachments,
  create: (data: any) => {
    const attachment = { 
      ...data, 
      id: `att_${attachmentIdCounter++}`,
      uploaded_at: new Date().toISOString()
    };
    loanAttachments.push(attachment);
    return attachment;
  },
  delete: (id: string) => {
    loanAttachments = loanAttachments.filter(a => a.id !== id);
    return true;
  }
};
