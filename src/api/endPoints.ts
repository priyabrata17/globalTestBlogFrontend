export const baseURL = "http://localhost:8080/api";

export const endPoints = {
  auth: {
    signup: "/auth/signup",
    login: "/auth/login",
    updateImage: "/auth/update-image",
    dashboard: "/auth/dashboard",
  },
  category: {
    create: "/create/category",
    view: "/all-category",
    update: "/update/category", //categoryId
    delete: "/delete/category", //categoryId
  },
  blog: {
    create: "/create/blog",
    view: "/all-blogs",
    viewSingle: "/blog", //blogId
    update: "/update/blog", //blogId
    delete: "/delete/blog", //blogId
  },
};
