// components/FilterBadges.tsx
import { X } from "lucide-react";

interface FilterState {
  paymentDone?: boolean;
  isActive?: boolean;
  planId?: number;
  expiryFilter?: string;
  expiryStartDate?: string;
  expiryEndDate?: string;
}

interface FilterBadgesProps {
  filters: FilterState;
  onClearFilter: (filterKey: keyof FilterState) => void;
  plans: any[];
}

export function FilterBadges({
  filters,
  onClearFilter,
  plans,
}: FilterBadgesProps) {
  const getFilterDisplayValue = (key: keyof FilterState, value: any) => {
    if (value === undefined || value === "") return "";

    switch (key) {
      case "paymentDone":
        return value === true ? "Paid" : "Trial";
      case "isActive":
        return value === true ? "Active" : "Inactive";
      case "planId":
        const plan = plans.find((p) => p.id === value);
        return plan ? plan.name : `Plan ${value}`;
      case "expiryFilter":
        const expiryLabels: Record<string, string> = {
          already_expired: "Already Expired",
          expire_next_1_month: "Expire Next Month",
          expire_next_3_months: "Expire Next 3 Months",
          expire_next_6_months: "Expire Next 6 Months",
          expire_next_1_year: "Expire Next Year",
          expired_past_1_month: "Expired Past Month",
          expired_past_3_months: "Expired Past 3 Months",
          expired_past_6_months: "Expired Past 6 Months",
          expired_past_1_year: "Expired Past Year",
          custom_date_range: "Custom Date Range",
        };
        return expiryLabels[value] || value.replace(/_/g, " ");
      case "expiryStartDate":
        return `From: ${new Date(value).toLocaleDateString()}`;
      case "expiryEndDate":
        return `To: ${new Date(value).toLocaleDateString()}`;
      default:
        return String(value);
    }
  };

  const activeFilters = Object.entries(filters).filter(
    ([_, value]) => value !== undefined && value !== ""
  );

  if (activeFilters.length === 0) return null;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {activeFilters.map(([key, value]) => (
        <span
          key={key}
          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
        >
          {key === "expiryFilter"
            ? "Expiry"
            : key === "expiryStartDate"
              ? "Start Date"
              : key === "expiryEndDate"
                ? "End Date"
                : key === "planId"
                  ? "Plan"
                  : key === "isActive"
                    ? "Account Status"
                    : key === "paymentDone"
                      ? "Payment Status"
                      : key.replace(/([A-Z])/g, " $1")}
          : {getFilterDisplayValue(key as keyof FilterState, value)}
          <X
            className="h-3 w-3 ml-1 cursor-pointer hover:text-blue-600"
            onClick={() => onClearFilter(key as keyof FilterState)}
          />
        </span>
      ))}
    </div>
  );
}
