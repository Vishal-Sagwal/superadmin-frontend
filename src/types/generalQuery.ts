export type GeneralQuery = {
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";

  paymentDone?: string;
  isActive?: string;
  planId?: string;
  expiryFilter?: string;
  expiryStartDate?: string;
  expiryEndDate?: string;
  // Other existing filters from your API
  isTrialExpired?: string;
  startDate?: string;
  endDate?: string;
  createdStartDate?: string;
  createdEndDate?: string;
};
