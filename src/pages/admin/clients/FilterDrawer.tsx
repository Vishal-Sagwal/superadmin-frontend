// components/FilterDrawer.tsx
import { useState, useEffect } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Filter, X } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterState {
  paymentDone?: boolean;
  isActive?: boolean;
  planId?: number;
  expiryFilter?: string;
  expiryStartDate?: string;
  expiryEndDate?: string;
}

interface FilterDrawerProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onApplyFilters: () => void;
  plans: any[];
  activeFilterCount: number;
}

export function FilterDrawer({
  filters,
  onFilterChange,
  onApplyFilters,
  plans,
  activeFilterCount,
}: FilterDrawerProps) {
  const [tempFilters, setTempFilters] = useState<FilterState>(filters);
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  // Reset temp filters when drawer opens
  useEffect(() => {
    if (isOpen) {
      setTempFilters(filters);

      // Parse date strings to Date objects for date pickers
      if (filters.expiryStartDate) {
        setStartDate(new Date(filters.expiryStartDate));
      } else {
        setStartDate(undefined);
      }

      if (filters.expiryEndDate) {
        setEndDate(new Date(filters.expiryEndDate));
      } else {
        setEndDate(undefined);
      }
    }
  }, [isOpen, filters]);

  const handleApplyFilters = () => {
    onFilterChange(tempFilters);
    onApplyFilters();
    setIsOpen(false);
  };

  const handleResetFilters = () => {
    const emptyFilters: FilterState = {
      paymentDone: undefined,
      isActive: undefined,
      planId: undefined,
      expiryFilter: undefined,
      expiryStartDate: undefined,
      expiryEndDate: undefined,
    };
    setTempFilters(emptyFilters);
    setStartDate(undefined);
    setEndDate(undefined);
    onFilterChange(emptyFilters);
    setIsOpen(false);
  };

  const handleClearFilter = (filterKey: keyof FilterState) => {
    if (
      filterKey === "paymentDone" ||
      filterKey === "isActive" ||
      filterKey === "planId"
    ) {
      setTempFilters((prev) => ({ ...prev, [filterKey]: undefined }));
    } else if (filterKey === "expiryFilter") {
      setTempFilters((prev) => ({
        ...prev,
        expiryFilter: undefined,
        expiryStartDate: undefined,
        expiryEndDate: undefined,
      }));
      setStartDate(undefined);
      setEndDate(undefined);
    } else {
      setTempFilters((prev) => ({ ...prev, [filterKey]: undefined }));
    }
  };

  // Helper function to get display value for Select
  const getSelectValue = (
    value: boolean | number | string | undefined
  ): string => {
    if (value === undefined) return "";
    if (typeof value === "boolean") return value ? "true" : "false";
    if (typeof value === "number") return value.toString();
    return value;
  };

  // Helper to check if filter has value
  const hasValue = (value: any): boolean => {
    return value !== undefined && value !== "";
  };

  // Handle date selection
  const handleStartDateSelect = (date: Date | undefined) => {
    setStartDate(date);
    const dateString = date ? format(date, "yyyy-MM-dd") : undefined;
    setTempFilters((prev) => ({ ...prev, expiryStartDate: dateString }));
  };

  const handleEndDateSelect = (date: Date | undefined) => {
    setEndDate(date);
    const dateString = date ? format(date, "yyyy-MM-dd") : undefined;
    setTempFilters((prev) => ({ ...prev, expiryEndDate: dateString }));
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline" className="relative">
          <Filter className="h-4 w-4 mr-2" />
          Filter
          {activeFilterCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </DrawerTrigger>
      <DrawerContent
        className=" h-full w-[450px] ml-auto rounded-none rounded-l-lg mt-0"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <div className="flex flex-col h-full ">
          <DrawerHeader className="border-b">
            <div className="flex justify-between">
              <div>
                <DrawerTitle className="text-xl text-start">Filter Clients</DrawerTitle>
                <DrawerDescription>
                  Apply filters to narrow down your search
                </DrawerDescription>
              </div>
              <DrawerClose asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                 <X />
                </Button>
              </DrawerClose>
            </div>
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            <div className="space-y-6">
              {/* Payment Done Filter */}
              {/* <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label
                    htmlFor="payment-filter"
                    className="text-sm font-medium"
                  >
                    Payment Status
                  </Label>
                  {hasValue(tempFilters.paymentDone) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleClearFilter("paymentDone")}
                      className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </Button>
                  )}
                </div>
                <Select
                  value={getSelectValue(tempFilters.paymentDone)}
                  onValueChange={(value) => {
                    if (value === "all") {
                      setTempFilters((prev) => ({
                        ...prev,
                        paymentDone: undefined,
                      }));
                    } else if (value === "true" || value === "false") {
                      setTempFilters((prev) => ({
                        ...prev,
                        paymentDone: value === "true",
                      }));
                    }
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select payment status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Paid</SelectItem>
                    <SelectItem value="false">Trial</SelectItem>
                  </SelectContent>
                </Select>
              </div> */}

              {/* Active Status Filter */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label
                    htmlFor="active-filter"
                    className="text-sm font-medium"
                  >
                    Account Status
                  </Label>
                  {hasValue(tempFilters.isActive) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleClearFilter("isActive")}
                      className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </Button>
                  )}
                </div>
                <Select
                  value={getSelectValue(tempFilters.isActive)}
                  onValueChange={(value) => {
                    if (value === "all") {
                      setTempFilters((prev) => ({
                        ...prev,
                        isActive: undefined,
                      }));
                    } else if (value === "true" || value === "false") {
                      setTempFilters((prev) => ({
                        ...prev,
                        isActive: value === "true",
                      }));
                    }
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select account status" />
                  </SelectTrigger>
                  <SelectContent>
                    {/* <SelectItem value="all">All</SelectItem> */}
                    <SelectItem value="true">Active</SelectItem>
                    <SelectItem value="false">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Plan Filter */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label htmlFor="plan-filter" className="text-sm font-medium">
                    Plan
                  </Label>
                  {hasValue(tempFilters.planId) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleClearFilter("planId")}
                      className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </Button>
                  )}
                </div>
                <Select
                  value={getSelectValue(tempFilters.planId)}
                  onValueChange={(value) => {
                    if (value === "all") {
                      setTempFilters((prev) => ({
                        ...prev,
                        planId: undefined,
                      }));
                    } else {
                      const planId = parseInt(value);
                      if (!isNaN(planId)) {
                        setTempFilters((prev) => ({
                          ...prev,
                          planId: planId,
                        }));
                      }
                    }
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a plan" />
                  </SelectTrigger>
                  <SelectContent>
                    {/* <SelectItem value="all">All Plans</SelectItem> */}
                    {plans.map((plan: any) => (
                      <SelectItem key={plan.id} value={plan.id.toString()}>
                        {plan.name} (₹{plan.unitAmount})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Expiry Date Filter */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label
                    htmlFor="expiry-filter"
                    className="text-sm font-medium"
                  >
                    Expiry Date
                  </Label>
                  {hasValue(tempFilters.expiryFilter) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleClearFilter("expiryFilter")}
                      className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </Button>
                  )}
                </div>
                <Select
                  value={tempFilters.expiryFilter || ""}
                  onValueChange={(value) =>
                    setTempFilters((prev) => ({
                      ...prev,
                      expiryFilter: value === "all" ? undefined : value,
                      // Clear date inputs when switching away from custom date range
                      ...(value !== "custom_date_range"
                        ? {
                            expiryStartDate: undefined,
                            expiryEndDate: undefined,
                          }
                        : {}),
                    }))
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select expiry filter" />
                  </SelectTrigger>
                  <SelectContent>
                    {/* <SelectItem value="all">All</SelectItem> */}
                    <SelectItem value="already_expired">
                      Already Expired
                    </SelectItem>
                    <SelectItem value="expire_next_1_month">
                      Expire in Next 1 Month
                    </SelectItem>
                    <SelectItem value="expire_next_3_months">
                      Expire in Next 3 Months
                    </SelectItem>
                    <SelectItem value="expire_next_6_months">
                      Expire in Next 6 Months
                    </SelectItem>
                    <SelectItem value="expire_next_1_year">
                      Expire in Next 1 Year
                    </SelectItem>
                    <SelectItem value="expired_past_1_month">
                      Expired in Past 1 Month
                    </SelectItem>
                    <SelectItem value="expired_past_3_months">
                      Expired in Past 3 Months
                    </SelectItem>
                    <SelectItem value="expired_past_6_months">
                      Expired in Past 6 Months
                    </SelectItem>
                    <SelectItem value="expired_past_1_year">
                      Expired in Past 1 Year
                    </SelectItem>
                    <SelectItem value="custom_date_range">
                      Custom Date Range
                    </SelectItem>
                  </SelectContent>
                </Select>

                {/* Custom Date Range Inputs with Date Pickers */}
                {tempFilters.expiryFilter === "custom_date_range" && (
                  <div className="space-y-3 mt-3 pt-3 border-t">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry-start-date" className="text-sm">
                          Start Date
                        </Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !startDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {startDate
                                ? format(startDate, "PPP")
                                : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={startDate}
                              onSelect={handleStartDateSelect}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                        {startDate && (
                          <Input
                            type="hidden"
                            value={format(startDate, "yyyy-MM-dd")}
                          />
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="expiry-end-date" className="text-sm">
                          End Date
                        </Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !endDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {endDate ? format(endDate, "PPP") : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={endDate}
                              onSelect={handleEndDateSelect}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                        {endDate && (
                          <Input
                            type="hidden"
                            value={format(endDate, "yyyy-MM-dd")}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <DrawerFooter className="border-t p-6 pt-4">
            <div className="flex gap-3 w-full">
              <Button onClick={handleApplyFilters} className="flex-1">
                Apply Filters
              </Button>
              <Button
                variant="outline"
                onClick={handleResetFilters}
                className="flex-1"
              >
                Reset All
              </Button>
            </div>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
