// API Client
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export interface ApiError {
  error: string;
  message: string;
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
}

async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Add token if available
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || error.error || "API Error");
  }

  return await response.json();
}

// Auth API calls
export const authAPI = {
  signup: (email: string, password: string, fullName: string) =>
    apiCall<ApiResponse<any>>("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password, fullName }),
    }),

  login: (email: string, password: string) =>
    apiCall<ApiResponse<any>>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
};

// Services API calls
export const servicesAPI = {
  get: (companyId: string) =>
    apiCall(`/api/companies/${companyId}/services`, { method: "GET" }),

  create: (companyId: string, data: any) =>
    apiCall(`/api/companies/${companyId}/services`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (companyId: string, serviceId: string, data: any) =>
    apiCall(`/api/companies/${companyId}/services/${serviceId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (companyId: string, serviceId: string) =>
    apiCall(`/api/companies/${companyId}/services/${serviceId}`, {
      method: "DELETE",
    }),
};

// Invoices API calls
export const invoicesAPI = {
  get: (companyId: string, status?: string) => {
    const query = status ? `?status=${status}` : "";
    return apiCall(`/api/companies/${companyId}/invoices${query}`);
  },

  create: (companyId: string, data: any) =>
    apiCall(`/api/companies/${companyId}/invoices`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getOne: (companyId: string, invoiceId: string) =>
    apiCall(`/api/companies/${companyId}/invoices/${invoiceId}`),

  updateStatus: (companyId: string, invoiceId: string, status: string) =>
    apiCall(`/api/companies/${companyId}/invoices/${invoiceId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};

// Expenses API calls
export const expensesAPI = {
  get: (companyId: string, category?: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (category) params.append("category", category);
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    const query = params.toString() ? `?${params.toString()}` : "";
    return apiCall(`/api/companies/${companyId}/expenses${query}`);
  },

  create: (companyId: string, data: any) =>
    apiCall(`/api/companies/${companyId}/expenses`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getSummary: (companyId: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    const query = params.toString() ? `?${params.toString()}` : "";
    return apiCall(`/api/companies/${companyId}/expenses/summary/by-category${query}`);
  },

  delete: (companyId: string, expenseId: string) =>
    apiCall(`/api/companies/${companyId}/expenses/${expenseId}`, {
      method: "DELETE",
    }),
};

// Reports API calls
export const reportsAPI = {
  getProfitLoss: (companyId: string, startDate: string, endDate: string) =>
    apiCall(
      `/api/companies/${companyId}/reports/profit-loss?startDate=${startDate}&endDate=${endDate}`
    ),

  getMonthly: (companyId: string, year: string) =>
    apiCall(`/api/companies/${companyId}/reports/monthly?year=${year}`),

  getServiceProfitability: (companyId: string) =>
    apiCall(`/api/companies/${companyId}/reports/services`),
};
