export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_AUTH_LOGIN: () => API_BASE_URL + "/api/auth/login",
  POST_AUTH_REGISTER: () => API_BASE_URL + "/api/auth/register",
  GET_MISSIONS: () => API_BASE_URL + "/api/missions",
  POST_MISSIONS: () => API_BASE_URL + "/api/missions",
  GET_MISSIONS_ID: (id) => API_BASE_URL + "/api/missions/" + id + "",
  GET_FLEET: () => API_BASE_URL + "/api/fleet",
  POST_FLEET: () => API_BASE_URL + "/api/fleet",
  PUT_FLEET_ID: (id) => API_BASE_URL + "/api/fleet/" + id + "",
  DELETE_FLEET_ID: (id) => API_BASE_URL + "/api/fleet/" + id + "",
  GET_BILLING_INVOICES: () => API_BASE_URL + "/api/billing/invoices",
  POST_BILLING_PAY: () => API_BASE_URL + "/api/billing/pay",
  GET_ADR_COMPLIANCE: () => API_BASE_URL + "/api/adr/compliance",
  GET_ADR_CLASSES: () => API_BASE_URL + "/api/adr/classes",
  GET_USERS_PROFILE: () => API_BASE_URL + "/api/users/profile",
  PUT_USERS_PROFILE: () => API_BASE_URL + "/api/users/profile",
  GET_ADMIN_USERS: () => API_BASE_URL + "/api/admin/users",
  PUT_ADMIN_USERS_ID_ROLE: (id) => API_BASE_URL + "/api/admin/users/" + id + "/role",
  PUT_ADMIN_USERS_ID_DISABLE: (id) => API_BASE_URL + "/api/admin/users/" + id + "/disable",
  POST_CONTACT: () => API_BASE_URL + "/api/contact",
  GET_DASHBOARD_KPIS: () => API_BASE_URL + "/api/dashboard/kpis"
};
