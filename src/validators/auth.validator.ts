
import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("ایمیل معتبر نیست")
  .max(254, "ایمیل بیش از حد طولانی است");

const passwordSchema = z
  .string()
  .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
  .refine(
    (value) => new TextEncoder().encode(value).length <= 72,
    "رمز عبور بیش از حد طولانی است",
  );

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ کاراکتر باشد")
    .max(100, "نام بیش از حد طولانی است"),
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, "رمز عبور الزامی است")
    .refine(
      (value) => new TextEncoder().encode(value).length <= 72,
      "رمز عبور بیش از حد طولانی است",
    ),
});
