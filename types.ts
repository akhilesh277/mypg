
export interface PaymentRecord {
  monthYear: string; // Format: "YYYY-MM"
  paidAt: string;    // ISO string
}

export interface PGMember {
  id: string;
  name: string;
  phone: string;
  rent: number;
  joinDate: string;  // YYYY-MM-DD
  photo?: string;    // Base64 string
  paidMonths: string[]; // List of "YYYY-MM" strings
}

export type ViewState = 'LIST' | 'ADD';
