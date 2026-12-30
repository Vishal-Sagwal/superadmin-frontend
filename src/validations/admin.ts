import z from "zod/v4";

export const designationSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(3, "Record must contain at least 3 character(s)")
    .nonempty(),
});

export const permissionSchema = z.object({
  moduleId: z.number().optional(),
  canCreate: z.boolean(),
  canRead: z.boolean(),
  canUpdate: z.boolean(),
  canDelete: z.boolean(),
});

export const userSchema = z.object({
  id: z.number().optional(),
  firstName: z.string().nonempty({ message: "First Name is required" }),
  lastName: z.string().nonempty({ message: "Last Name is required" }),
  email: z.email({ message: "Email is not valid" }),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .optional(),
  isActive: z.boolean(),
  designation_id: z.number().refine((val) => val !== 0, {
    message: "Designation is required",
  }),
  permissions: z.array(permissionSchema).optional(),
});

export const clientSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "Name is required"),
  organizationName: z.string().min(1, "Organization name is required"),
  domain: z.string().optional().nullable(),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional().nullable(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-=[\]{};':"\\|,.<>/?]).+$/,
      "Password must include at least one uppercase letter, one lowercase letter, one number, and one special character"
    )
    .optional()
    .nullable(),

  avatar: z.string().optional().nullable(),
  planId: z.number().int().positive("Plan is required"),
  trialPeriodDays: z.number().int().min(0),
  isTrialExpired: z.boolean(),
  paymentDone: z.boolean().optional(),
  startDate: z.string().optional(),
  planAmount: z.number().optional().nullable(),
  ActualStartDate: z.string().optional(),
  ActualEndDate: z.string().optional(),
  isActive: z.boolean(),
  extendPlanExpireDate: z.string().optional(),
  plan: z
    .object({
      id: z.number().optional(),
      name: z.string().optional(),
      unitAmount: z.number().optional(),
    })
    .optional(),
});

export const moduleSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(3, "Record must contain at least 3 character(s)")
    .nonempty(),
  isActive: z.boolean(),
});

export const featureSchema = z.object({
  id: z.number().optional(),
  label: z
    .string()
    .min(3, "Record must contain at least 3 character(s)")
    .nonempty(),
  key: z.string().optional(),
});

export const planFeatureSchema = z.object({
  id: z.number().optional(),
  planId: z.number({ message: "Plan is required" }).min(1, "Plan is required"),
  featureId: z
    .number({ message: "Feature is required" })
    .min(1, "Feature is required"),
  value: z.string({ message: "Value is required" }).min(1, "Value is required"),
  type: z.string({ message: "Type is required" }).min(1, "Type is required"),
  label: z.string().optional(),
});

export const billingIntervalSchema = z.object({
  interval: z.enum(["MONTHLY", "QUARTERLY", "HALFYEARLY", "YEARLY"]),
  amount: z
    .number({ message: "Amount must be a valid number" })
    .min(0, "Amount must be greater than or equal to 0")
    .optional(),
  discount: z
    .number({ message: "Discount must be a valid number" })
    .min(0, "Discount must be greater than or equal to 0")
    .optional(),
});


export const planSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(3, "Record must contain at least 3 character(s)")
    .nonempty(),
  code: z.string().min(3, "Code must contain at least 3 character(s)"),
  currency: z
    .string()
    .min(3, "Currency must contain at least 3 character(s)")
    .max(3, "Currency must contain at most 3 character(s)"),
  description: z.string().optional(),
  unitAmount: z
    .number({ message: "Amount must be a valid number" })
    .min(0, "Amount must be greater than or equal to 0")
    .optional(),
  trialPeriodDays: z
    .number({ message: "Trial period must be a valid number" })
    .min(0, "Trial period must be greater than or equal to 0")
    .optional(),
  isActive: z.boolean(),
  features: z.array(planFeatureSchema).optional(),
  billingIntervals: z
    .array(billingIntervalSchema)
    .min(1, "At least one billing interval is required")
    .optional(),
});

export const couponSchema = z.object({
  id: z.string().optional(),
  code: z.string().min(3, "Code must contain at least 3 character(s)"),
  plans: z.array(z.number()).min(1, "At least one plan is required"),
  name: z.string().min(3, "Name must contain at least 3 character(s)"),
  description: z
    .string()
    .min(3, "Description must contain at least 3 character(s)"),
  discountType: z.enum(["PERCENTAGE", "FIXED_AMOUNT", "FREE_TRIAL_EXTENSION"]),
  discountValue: z
    .number({ message: "Discount value must be a valid number" })
    .min(1, "Discount must be greater than or equal to 1"),
  minimumAmount: z
    .number({ message: "Minimum amount must be greater than 0" })
    .min(1)
    .optional(),
  maximumDiscount: z
    .number({ message: "Maximum discount must be greater than 0" })
    .min(1)
    .optional(),
  usageLimit: z
    .number()
    .int({ message: "Usage limit must be a valid number" })
    .min(1, "Usage limit must be greater than or equal to 1"),
  usageLimitPerUser: z
    .number()
    .int({ message: "Usage limit must be a valid number" })
    .min(1, "Usage limit per user must be greater than or equal to 1"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  isActive: z.boolean(),
});

export const emailTemplateSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, "Name must contain at least 3 character(s)"),
  subject: z.string().min(3, "Subject must contain at least 3 character(s)"),
  body: z.string().min(3, "Body must contain at least 3 character(s)"),
});


export const jobProfileSchema = z.object({
  id: z.string().optional(),

  jobCode: z
    .string()
    .min(2, "Job Code must contain at least 2 characters")
    .nonempty("Job Code is required"),

  jobTitle: z
    .string()
    .min(2, "Job Title must contain at least 2 characters")
    .nonempty("Job Title is required"),

  industryId: z
    .string()
    .uuid("Industry is required"),

  isActive: z.boolean(),
});










export const termsPolicySchema = z.object({
  id: z.number().optional(),
  policyCode: z.string().min(1, "Policy code is required"),
  title: z.string().min(1, "Title is required"),
  category: z.string().min(1, "Category is required"),
  content: z.string().min(1, "Content is required"),
  isActive: z.boolean().optional(),
  createdBy: z.string().optional(),
});
export const industrySchema = z.object({
  id: z.number().optional(),
  industryCode: z.string().min(1, "Industry code is required"),
  industryName: z.string().min(1, "Industry name is required"),
  description: z.string().optional(),
  isActive: z.boolean().default(true),
  createdBy: z.number().nullable().optional(),
});

