import api from "./axios";

export const getSellerProfile = async () => {
  const response = await api.get("/seller/profile");
  return response.data;
};