let globalPrincipal = null;

export const setGlobalPrincipal = (value) => {
  globalPrincipal = value;
  localStorage.setItem("principal", value);
};

export const getGlobalPrincipal = () => {
  if (!globalPrincipal) {
    globalPrincipal = localStorage.getItem("principal");
  }
  return globalPrincipal;
};

export const clearGlobalPrincipal = () => {
  globalPrincipal = null;
  localStorage.removeItem("principal");
};
