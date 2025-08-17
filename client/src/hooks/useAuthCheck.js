import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useSelector } from "react-redux";

export default function useAuthCheck() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState('')
  const {user} = useSelector(store => store.auth)

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/isauthenticated", {
          withCredentials: true
        });

        if (res.data.success) {
          setRole(res.data.role)
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        toast.error("Login first!!")
        setIsAuthenticated(false);
      } finally {
        setAuthChecked(true); 
      }
    };

    verifyUser();
  }, [user]);

  return { isAuthenticated, authChecked, role };
}
