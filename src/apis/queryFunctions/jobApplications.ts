import { asyncPostList, asyncUploadFile } from "@/setup/flexbiz-api-provider/coreFunction";

export const postJobApplications = async (avatar: File | null, cv: File | null, values: any) => {
  const token = process.env.public_token || "";
  
  let pathAvatar = "";
  let pathCv = "";

  // Upload avatar
  if (avatar) {
    try {
      const res = await asyncUploadFile({ token, folder: "job_applications", file: avatar });
      if (res?.file?.path) {
        pathAvatar = res.file.path;
      }
    } catch (error) {
      console.error("Avatar upload failed", error);
    }
  }

  // Upload cv
  if (cv) {
    try {
      const res = await asyncUploadFile({ token, folder: "job_applications", file: cv });
      if (res?.file?.path) {
        pathCv = res.file.path;
      }
    } catch (error) {
      console.error("CV upload failed", error);
    }
  }

  const data = { ...values };
  data.avatar = pathAvatar;
  data.cv = pathCv;

  return await asyncPostList({
    access_token: token,
    collection_name: "job_applications",
    data: [data],
  });
};
