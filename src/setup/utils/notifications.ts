import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function appAlert(
  message: string,
  type: "success" | "error" | "warning" | "info",
) {
  toast[type](message);
}
