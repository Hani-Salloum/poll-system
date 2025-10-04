export interface LoginPayload {
  email: string;
  password: string;
  device_token: string;
}

export interface SaveDeviceTokenPayload {
  token: string;
}

export interface PrepareResetPasswordPayload {
  email: string;
}

export type ResetPasswordPayload = PrepareResetPasswordPayload & {
  reset_password_code: string;
  password: string;
};
