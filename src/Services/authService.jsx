import axios from "axios";
import apiClient from "../api/api";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
export const registerUser = async (payload) => {
  try {
    const response = await apiClient.post("/auth/signup", payload);
    if (response.status === 201) {
      toast.success("Registration successful!");
    }
    return response.data;
  } catch (error) {
    console.error("Registration failed:", error.response.data.message);
    toast.error(`Registration failed: ${error.response.data.message}`);
  }
};
export const loginUser = async (payload) => {
  console.log("function has been hitted")
  try {
    const response = await apiClient.post("/auth/login", payload);
    console.log(response);
    if (response.status === 200) {
      toast.success("LoggedIn Successfully!");
    }
    localStorage.setItem("token", response.data.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.data.user));
    return response.data;
  } catch (error) {
    console.error("Login failed:", error.response.data.message);
    toast.error(`Login failed: ${error.response.data.message}`);
  }
};
export const tutorSignup = async (formData) => {
  try {
    const response = await apiClient.post("/tutor-signup", formData,{
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Tutor signup failed:", error.response.data.message);
    toast.error(`Tutor signup failed: ${error.response.data.message}`);
  }
}