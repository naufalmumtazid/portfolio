import axios from "axios";
import { useRouter } from "next/navigation";

export const useLogout = () => {
  const router = useRouter();

  const logout = async () => {
    try {
      await axios.post("/api/admin/logout");
      router.push("/login");
    } catch (error: any) {
      console.error("Failed to logout. Please try again.");
    }
  };

  return { logout };
};
