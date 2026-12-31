import api from "./axios";

export const getShipments = async () => {
  const response = await api.get("/shipments/");
  return response.data;
};

export const getShipment = async (id) => {
  const response = await api.get(`/shipments/${id}`);
  return response.data;
};

export const createShipment = async (data) => {
  const response = await api.post("/shipments/", data);
  return response.data;
};

export const updateShipment = async (id, data) => {
  const response = await api.patch(`/shipments/${id}`, data);
  return response.data;
};

export const assignDeliveryPartner = async (id, partnerId) => {
  const response = await api.patch(
    `/shipments/${id}/assign-partner`,
    { delivery_partner_id: partnerId }
  );

  return response.data;
};

export const getMyCustomerShipments = async () => {
  const response = await api.get("/shipments/customer/my-shipments");
  return response.data;
};

export const getMyPartnerShipments = async () => {
  const response = await api.get("/shipments/delivery-partner/my-shipments");
  return response.data;
};

export const updateShipmentStatus = async (id, status) => {
  const response = await api.patch(`/shipments/${id}/status`, { status });
  return response.data;
};

export const updatePartnerShipmentStatus = async (id, status) => {
  const response = await api.patch(
    `/shipments/delivery-partner/${id}/status`,
    { status }
  );

  return response.data;
};