import api from "./axios";

export const getDeliveryPartners = async () => {
  const response = await api.get("/delivery-partners/");
  return response.data;
};

export const getDeliveryPartner = async (id) => {
  const response = await api.get(`/delivery-partners/${id}`);
  return response.data;
};

export const createDeliveryPartner = async (data) => {
  const response = await api.post("/delivery-partners/", data);
  return response.data;
};

export const updateDeliveryPartner = async (id, data) => {
  const response = await api.patch(`/delivery-partners/${id}`, data);
  return response.data;
};

export const deleteDeliveryPartner = async (id) => {
  const response = await api.delete(`/delivery-partners/${id}`);
  return response.data;
};

export const getMyPartnerProfile = async () => {
  const response = await api.get("/delivery-partners/me/profile");
  return response.data;
};