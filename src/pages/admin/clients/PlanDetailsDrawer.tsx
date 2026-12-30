// components/PlanDetailsSheet.tsx (Alternative)
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Calendar, CheckCircle, Clock } from "lucide-react";
import { format } from "date-fns";

interface PlanDetailsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan: any;
  // paymentDone: boolean;
  trialPeriodDays: number;
  startDate?: Date;
  endDate?: Date;
}

export function PlanDetailsDrawer({
  open,
  onOpenChange,
  plan,
  // paymentDone,
}: PlanDetailsSheetProps) {
  if (!plan) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[40%] sm:max-w-[35%]">
        <div className="flex flex-col h-full pl-6 pr-6">
          <SheetHeader className="border-b pb-4 pl-[-80px]">
            <SheetTitle className="text-xl">{plan.name}</SheetTitle>
            <SheetDescription>{plan.selectedBillingInterval} </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto py-4">
            {/* Same content as above */}
            <div className="space-y-6">
              {/* Price and Trial Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  {/* <DollarSign className="h-5 w-5 text-green-600" /> */}
                  <div>
                    <p className="text-sm text-gray-500">Price</p>
                    <p className="text-lg font-semibold">
                      {plan.planAmount} {plan?.currency}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-500">Trial Period</p>
                    <p className="text-lg font-semibold">
                      {plan.trialPeriodDays} days
                    </p>
                  </div>
                </div>
              </div>

              {/* Date Information */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700">
                  Subscription Timeline
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-500">Start Date</p>
                      <p className="text-sm font-medium">
                        {plan.startDate
                          ? format(plan.startDate, "dd/MM/yyyy")
                          : "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-500">Expiry Date</p>
                      <p className="text-sm font-medium">
                        {plan.expiryDate
                          ? format(plan.expiryDate, "dd/MM/yyyy")
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-2 bg-yellow-50 rounded border border-yellow-200 my-6">
                  <p className="text-xs text-yellow-700">
                    {/* {paymentDone
                      ? "Paid subscription: 1 year access from start date"
                      : `Trial period: ${trialPeriodDays} days free access, then subscription starts`} */}
                    {plan.selectedBillingInterval} - {plan.planAmount}
                  </p>
                </div>
              </div>

              {/* Plan Features */}
              {plan.features && plan.features.length > 0 ? (
                <div className="space-y-3">
                  <h3 className="font-medium text-gray-700">
                    Features Included
                  </h3>
                  <div className="space-y-2">
                    {plan.features.map((feature: any, index: number) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                        <span className="text-sm">{feature.label} -</span>
                        <span className="text-sm font-medium">
                          {feature.value == "TRUE"
                            ? "Yes"
                            : feature.value == "FALSE"
                              ? "No"
                              : feature.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <h3 className="font-medium text-gray-700">
                    Features Included
                  </h3>
                  <div className="text-sm text-gray-500 italic">
                    No specific features listed for this plan
                  </div>
                </div>
              )}

              {/* Billing Information */}
              <div className="space-y-2 ">
                <h3 className="font-medium text-gray-700">Billing Details</h3>
                <div className="text-sm space-y-1">
                  {/* {plan.billingInterval && (
                    <p>
                      <span className="text-gray-500">Billing Interval:</span>{" "}
                      <span className="font-medium">{plan.billingInterval}</span>
                    </p>
                  )} */}
                  <p>
                    <span className="text-gray-500">Currency:</span>{" "}
                    <span className="font-medium">{plan.currency || ""}</span>
                  </p>
                  {/* {plan.code && (
                    <p>
                      <span className="text-gray-500">Code:</span>{" "}
                      <span className="font-medium">{plan.code}</span>
                    </p>
                  )} */}
                  {plan.description && (
                    <div className="mt-2 pt-2 border-t">
                      <p className="text-gray-500 mb-1">Description:</p>
                      <p className="text-sm">{plan.description}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Plan Summary */}
              {/* <div className="p-3 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-700 mb-2">Summary</h3>
                <ul className="text-sm space-y-1">
                  <li className="flex justify-between">
                    <span className="text-gray-600">Plan Type:</span>
                    <span className="font-medium">
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Total Cost:</span>
                    <span className="font-medium">
                     
                    </span>
                  </li>
                </ul>
              </div> */}
            </div>
          </div>

          <SheetFooter className="border-t pt-4">
            <SheetClose asChild>
              <Button variant="outline" className="w-full">
                Close
              </Button>
            </SheetClose>
          </SheetFooter>
        </div>
      </SheetContent>
    </Sheet>
  );
}
