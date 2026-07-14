import type { IBlog, ILogin } from "../types/type";
import axiosInstance from "./axiosInstance";
import { endPoints } from "./endPoints";

class ApiFunctions {
  signup = async (formData: FormData) => {
    try {
      const res = await axiosInstance.post(endPoints.auth.signup, formData);
      return res?.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Something went wrong !!",
      );
    }
  };

  login = async (formData: ILogin) => {
    try {
      const res = await axiosInstance.post(endPoints.auth.login, formData);
      return res?.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Something went wrong !!",
      );
    }
  };
  dashboard = async () => {
    try {
      const res = await axiosInstance.get(endPoints.auth.dashboard);
      return res?.data?.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Something went wrong !!",
      );
    }
  };

  createBlog = async (formData: IBlog) => {
    try {
      const res = await axiosInstance.post(endPoints.blog.create, formData);
      return res?.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Something went wrong !!",
      );
    }
  };

  viewSingleBlog = async (blogId: string) => {
    try {
      const res = await axiosInstance.get(
        `${endPoints.blog.viewSingle}/${blogId}`,
      );
      console.log(res?.data?.data);
      return res?.data?.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Error Something went wrong !!",
      );
    }
  };

  viewBlog = async () => {
    try {
      const res = await axiosInstance.get(endPoints.blog.view);
      console.log(res?.data?.data[0]?.blogs);
      return res?.data?.data;
      // return res?.data?.data[0]?.blogs;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Error Something went wrong !!",
      );
    }
  };

  updateBlog = async (blogId: string, formData: IBlog) => {
    try {
      const res = await axiosInstance.patch(
        `${endPoints.blog.update}/${blogId}`,
        formData,
      );
      return res?.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Something went wrong !!",
      );
    }
  };

  deleteBlog = async (blogId: string) => {
    try {
      const res = await axiosInstance.delete(
        `${endPoints.blog.delete}/${blogId}`,
      );
      return res?.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Something went wrong !!",
      );
    }
  };

  viewCategory = async () => {
    try {
      const res = await axiosInstance.get(endPoints.category.view);
      return res?.data?.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || "Something went wrong !!",
      );
    }
  };
}

export const apiFunctions = new ApiFunctions();
