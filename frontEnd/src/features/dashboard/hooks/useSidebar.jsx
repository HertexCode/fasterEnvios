import { useNavigate } from "react-router-dom";

const useSidebar = () => {
  const navegar = useNavigate();

  const salir = () => {
    navegar("/home");
    localStorage.removeItem("token");
  };

  return { salir };
};

export default useSidebar;
