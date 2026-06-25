import { envConfig } from "../consts";
import {
  asyncGetItem,
  asyncGetList,
  asyncPostItem,
  asyncPostList,
} from "./coreFunction";

declare const grecaptcha: any;

class APIs {
  private idApp: string;
  private groupId: string;

  constructor() {
    this.idApp = envConfig.ID_APP ?? "";
    this.groupId = envConfig.GROUP_ID ?? "";
  }

  // ✅ Lấy thông tin user bằng token
  async getUserInfoByToken(token: string): Promise<any> {
    return await asyncGetItem({ collection_name: "user", id: token });
  }

  // ✅ Lấy profile user
  async getProfile(token: string, userName: string): Promise<any> {
    return await asyncGetList({
      collection_name: "profile",
      options: { condition: { email: userName } },
      access_token: token,
    });
  }

  // ✅ Lấy thông tin app
  async getAppInfo(token: string, id_app: string = ""): Promise<any> {
    return await asyncGetItem({
      collection_name: "app",
      id: id_app,
      access_token: token,
    });
  }

  // ✅ Đăng nhập bằng username & password
  // async login(username: string, password: string, once: boolean = false): Promise<any> {
  //   let url = `/auth/local?id_app=${this.idApp}&group_id=${this.groupId}`;
  //   if (once) url += "&once=1";

  //   const Authorization = `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`;
  //   return await asyncGetItem({ collection_name: "auth", id: "local", access_token: url,[{ name: "Authorization", value: Authorization }] });
  // }

  // ✅ Đăng ký user mới
  async signup(data: any): Promise<any> {
    data.id_app = this.idApp;
    data.group_id = this.groupId;
    return await asyncPostItem({ collection_name: "signup", data });
  }

  // ✅ Đăng xuất user
  async logout(token: string): Promise<any> {
    return await asyncGetItem({
      collection_name: "user",
      id: "logout",
      access_token: token,
    });
  }

  // ✅ Reset mật khẩu
  async resetPassword(email: string): Promise<any> {
    return await asyncGetItem({ collection_name: "resetpassword", id: email });
  }

  // ✅ Lấy thông tin khách hàng bằng email
  async getCustomerByEmail(
    token: string,
    email: string,
    fields?: string
  ): Promise<any> {
    return await asyncGetList({
      collection_name: "customer",
      options: { condition: { of_user: email }, fields },
      access_token: token,
    });
  }

  // ✅ Đăng nhập bằng email
  async loginWithEmail(email: string): Promise<any> {
    if (typeof grecaptcha === "undefined") {
      throw new Error("Google reCAPTCHA chưa được tải. Vui lòng thử lại.");
    }

    try {
      const token = await grecaptcha.execute(
        envConfig.GOOGLE_RECAPTCHA_SITE_KEY,
        { action: "SENDOTP" }
      );
      return await asyncGetItem({
        collection_name: "send-otp",
        id: email,
        access_token: token,
      });
    } catch (error: any) {
      throw new Error(error.message || "Lỗi khi tải Google reCAPTCHA");
    }
  }

  // ✅ Đổi mật khẩu
  async changePassword(token: string, passwords: any): Promise<any> {
    return await asyncPostItem({
      collection_name: "changepassword",
      data: passwords,
      access_token: token,
    });
  }

  // ✅ Lấy thông tin ứng dụng
  async asyncGetAppInfo(
    token: string = "",
    _id_app: string = "",
    fields: string = ""
  ): Promise<any> {
    return await asyncGetItem({
      collection_name: "app",
      id: _id_app,
      options: { fields },
      access_token: token,
    });
  }

  // ✅ Lấy thông tin người dùng bằng token
  async asyncGetUserInfoByToken(token?: string): Promise<any> {
    token = token || localStorage.getItem("token") || "";
    if (!token) throw new Error("Không tìm thấy token");

    return await asyncGetItem({
      collection_name: "user",
      id: token,
      access_token: token,
    });
  }

  async postSubscribe(inputValues: Record<string, any>) {
    return await asyncPostItem({
      collection_name: "ecomsubscribed",
      data: inputValues,
    });
  }
}

const apis = new APIs();
export default apis;
