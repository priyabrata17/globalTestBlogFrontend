export interface INavLinks {
  name: string;
  path: string;
}

export interface ILogin {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface ISignupForm {
  fullname: string;
  email: string;
  password: string;
  image: File;
  role: "ADMIN" | "USER" | "WRITTER";
}

//create-update Blog
export interface IBlog {
  title: string;
  content: string;
  description: string;
  categoryId: string;
}

//Get Blogs
export interface IImage {
  url: string;
  imageId: string;
}

export interface IAuthor {
  fullname: string;
  image: IImage;
}

export interface ICategory {
  _id: string;
  title: string;
  description: string;
}

export interface IAllBlogs {
  _id: string;
  author: IAuthor;
  title: string;
  description: string;
  content: string;
  category: ICategory;
  createdAt: string;
}

export interface ISingleBlog {
  _id: string;
  author: IAuthor;
  title: string;
  description: string;
  content: string;
  categoryId: ICategory;
  createdAt: string;
}

//category
export interface ICategory {
  _id: string;
  title: string;
  description: string;
}

//dashboard
export interface IDashboard {
  fullname: string;
  email: string;
  image: {
    url: string;
    imageId: string;
  };
}
