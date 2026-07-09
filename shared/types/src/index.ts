export type UserRole = 'APPLICANT' | 'ATTORNEY' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  userId: string;
  firstName: string; // Decrypted at runtime
  lastName: string;  // Decrypted at runtime
  phone?: string;    // Decrypted at runtime
  currentStatus?: string;
  targetStatus?: string;
}

export type CaseStatus = 'DRAFT' | 'ACTIVE' | 'FILED' | 'APPROVED' | 'DENIED';

export interface Case {
  id: string;
  userId: string;
  caseType: string; // e.g. "I-130", "I-485", "N-400"
  status: CaseStatus;
  receiptNumber?: string;
  filedDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Document {
  id: string;
  caseId: string;
  s3Key: string;
  fileName: string;
  fileType: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  ocrData?: Record<string, any>;
  createdAt: string;
}

export interface TimelineEvent {
  id: string;
  caseId: string;
  title: string;
  description: string;
  estimatedDate?: string;
  actualDate?: string;
  status: 'UPCOMING' | 'COMPLETED' | 'DELAYED';
  createdAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: string[];
  };
  meta?: {
    timestamp: string;
  };
}
