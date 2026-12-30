import {
  designationSchema,
  userSchema,
  moduleSchema,
  featureSchema,
  planSchema,
  planFeatureSchema,
  couponSchema,
  emailTemplateSchema,
  clientSchema,
  // industrySchema,
  jobProfileSchema,
} from "@/validations";
import type z from "zod/v4";

export type TDesignation = z.infer<typeof designationSchema>;
export type TUser = z.infer<typeof userSchema>;
export type TClient = z.infer<typeof clientSchema>;
// export type TIndustry = z.infer<typeof industrySchema>;
export type TJobProfile = z.infer<typeof jobProfileSchema>;
export type TModule = z.infer<typeof moduleSchema>;
export type TFeature = z.infer<typeof featureSchema>;
export type TPlan = z.infer<typeof planSchema>;
export type TPlanFeature = z.infer<typeof planFeatureSchema>;

export interface TIndustry {
  id?: number;
  industryCode: string;
  industryName: string;
  description?: string | null;
  isActive: boolean | any;
  createdBy?: number | null;
  createdAt?: string;
  updatedAt?: string;
}

export type TTermsPolicy = {
  id?: number;
  policyCode: string;
  title: string;
  category: string;
  content: string;
  isActive?: boolean;
  createdBy?: string;
};
export type THistoryLog = {
  id: number;
  type: "EDIT" | "DELETE";
  name: string;
  email: string;
  oldRecord: object;
  newRecord: object;
  updatedAt: Date;
  createdAt: Date;
};
export type TCoupon = z.infer<typeof couponSchema>;
export type TLoginLog = {
  loginTime: Date;
  ipAddress: string;
  userAgent: string;
  duration: number;
  email: string;
  firstName: string;
  lastName: string;
  status: string;
  failureReason: string;
};
export type TEmailTemplate = z.infer<typeof emailTemplateSchema>;
