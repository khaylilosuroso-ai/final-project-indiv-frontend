export const getUser = () => {
  if (typeof window === "undefined") return null;
  return JSON.parse(localStorage.getItem("user") || "null");
};

export const isLoggedIn = () => {
  return !!getUser();
};

export const logout = () => {
  localStorage.removeItem("user");
};