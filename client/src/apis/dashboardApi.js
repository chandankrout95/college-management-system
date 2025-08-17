import axiosInstance from "./axiosInstance";

export const getDashboardData = async () => {
  try {
    const res = await axiosInstance.get("user/dashboard"); 
    return res.data; 
  } catch (error) {
    console.error("Dashboard API Error:", error);
    throw error?.response?.data || { success: false, message: "Something went wrong" };
  }
};
