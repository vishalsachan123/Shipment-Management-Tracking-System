import api from "./axios";

export const trackShipment = async (trackingNumber) => {
  const response = await api.get(`/tracking/${trackingNumber}`);
  return response.data;
};

export const getCustomerTracking = async (id) => {
  const response = await api.get(`/tracking/customer/${id}`);
  return response.data;
};

export const getSellerTracking = async (id) => {
  const response = await api.get(`/tracking/seller/${id}`);
  return response.data;
};

export const getPartnerTracking = async (id) => {
  const response = await api.get(`/tracking/delivery-partner/${id}`);
  return response.data;
};