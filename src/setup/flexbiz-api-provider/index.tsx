import React, { createContext, useContext, useEffect, useState } from "react";
import APIs from "./APIs";
import { getFromStorage, setToStorage } from "../utils/localStorageUtils";
import { appAlert } from "../utils/notifications";
import { envConfig } from "../consts";

interface APIContextType {
  userInfo: any;
  appInfo: any;
  config: typeof envConfig;
  apis: typeof APIs;
  token: string | null;
  toast: (message: string) => void;
  alert: (
    message: string,
    callback?: () => void,
    type?: "info" | "success" | "error" | "warning"
  ) => void;
  setProgressStatus: (
    status: boolean,
    callback?: () => void,
    title?: string
  ) => void;
  prompt: (
    title: string,
    defaultValue?: string,
    callback?: (value: string) => void,
    options?: any
  ) => void;
}

const APIContext = createContext<APIContextType | undefined>(undefined);

export const useApiContext = (): APIContextType => {
  const context = useContext(APIContext);
  if (!context) {
    throw new Error("useApiContext phải được dùng bên trong APIProvider");
  }
  return context;
};

const APIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [apis] = useState(APIs);
  const [config] = useState(envConfig);
  const [userInfo, setUserInfo] = useState<any>(
    getFromStorage("userInfo") || null
  );
  const [token, setToken] = useState<any>(getFromStorage("token") || null);
  const [appInfo, setAppInfo] = useState<any>(null);

  //  Lưu ID_APP vào localStorage khi component mount
  useEffect(() => {
    setToStorage("ID_APP", config.ID_APP);
    if (!token) {
      const storedToken = getFromStorage("token");
      setToken(storedToken);
    }
  }, []);

  //  Lấy thông tin ứng dụng từ API
  useEffect(() => {
    const getAppInfo = async () => {
      try {
        const appData = await apis.asyncGetAppInfo(
          config.PUBLIC_TOKEN,
          config.ID_APP
        );
        setToStorage("appInfo", appData);
        setAppInfo(appData);
      } catch (error) {
        console.error("Lỗi khi lấy thông tin ứng dụng", error);
      }
    };
    getAppInfo();
  }, [apis, config.PUBLIC_TOKEN, config.ID_APP]);

  //  Xác thực token và lấy thông tin người dùng
  useEffect(() => {
    if (!token || !config.ID_APP) return;

    const verifyUserToken = async () => {
      try {
        const userData = await apis.asyncGetUserInfoByToken(token);
        userData.token = token;
        setUserInfo(userData);
        setToStorage("userInfo", userData);
      } catch (error) {
        console.warn("Token không hợp lệ, xóa khỏi localStorage");
        setToStorage("token", null);
        setToken(null);
      }
    };
    verifyUserToken();
  }, [token, apis, config.ID_APP]);

  const toast = (message: string) => {
    appAlert(message, "info");
  };

  const alert = (
    message: string,
    callback?: () => void,
    type: "info" | "success" | "error" | "warning" = "info"
  ) => {
    appAlert(message, type);
    if (callback) callback();
  };

  const setProgressStatus = (
    status: boolean,
    callback?: () => void,
    title?: string
  ) => {
    // console.log("Set progress status:", status, title);
    if (callback) callback();
  };

  const prompt = (
    title: string,
    defaultValue?: string,
    callback?: (value: string) => void,
    options?: any
  ) => {
    // console.log("Prompt:", title, defaultValue, options);
    if (callback) callback(defaultValue || "");
  };

  return (
    <APIContext.Provider
      value={{
        userInfo,
        appInfo,
        config,
        apis,
        token,
        toast,
        alert,
        setProgressStatus,
        prompt,
      }}
    >
      {children}
    </APIContext.Provider>
  );
};

export default APIProvider;
