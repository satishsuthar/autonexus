import { z } from "zod";
import { allPermissions } from "../../common/auth/permissions.js";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address.").transform((value) => value.toLowerCase()),
  password: z.string().min(8, "Password must be at least 8 characters.")
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    companyName: z.string().trim().min(1, "Company name is required."),
    fullName: z.string().trim().min(1, "Full name is required."),
    email: z.string().email("Enter a valid email address.").transform((value) => value.toLowerCase()),
    mobile: z.string().trim().min(1, "Mobile number is required."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string()
  })
  .refine((input) => input.password === input.confirmPassword, {
    message: "Passwords must match.",
    path: ["confirmPassword"]
  });

const permissionSchema = z.array(z.enum(allPermissions as [string, ...string[]]));

export const roleWriteSchema = z.object({
  name: z.string().trim().min(1, "Role name is required."),
  description: z.string().trim().optional().default(""),
  permissions: permissionSchema
});

export const userUpdateSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required."),
  mobile: z.string().trim().min(1, "Mobile number is required."),
  roleId: z.string().trim().min(1, "Role is required."),
  status: z.enum(["active", "disabled"])
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type RoleWriteInput = z.infer<typeof roleWriteSchema>;
export type UserUpdateInput = z.infer<typeof userUpdateSchema>;
