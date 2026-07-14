import * as yup from "yup";

export const signupSchema = yup.object({
  fullname: yup.string().required("Fullname is required"),

  email: yup.string().email("Invalid email").required("Email is required"),

  password: yup.string().required("Password is required"),

  image: yup.mixed<File>().required("Profile image is required"),
  role: yup
    .string()
    .oneOf(["USER", "ADMIN", "WRITTER"], "Invalid role")
    .default("USER"),
});

export const loginSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
  rememberMe: yup.boolean().required().default(false),
});

export const blogSchema = yup.object({
  title: yup
    .string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  content: yup
    .string()
    .required("Content is required")
    .min(20, "Content must be at least 20 characters"),

  description: yup
    .string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),

  categoryId: yup.string().required("Category is required"),
});
