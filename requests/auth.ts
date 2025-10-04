"use server";

import {
  LoginPayload,
  PrepareResetPasswordPayload,
  ResetPasswordPayload,
  SaveDeviceTokenPayload,
} from "@/types/auth";
import { api } from "@/utils/axios";
import { cookies } from "next/headers";

export async function loginUser(data: LoginPayload) {
  try {
    const response = await api.post(`auth/login/`, data);

    const { accessToken } = response.data;

    const cookieStore = await cookies();
    cookieStore.set("token", accessToken, {
      httpOnly: false,
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return { success: true };
  } catch (error: unknown) {
    throw error;
  }
}

export async function logoutUser() {
  try {
    await api.get(`auth/me/logout/`);
    const cookieStore = await cookies();
    cookieStore.delete("token");
  } catch (error) {
    console.log(error);
  }
}

export async function logoutFromAllOtherDevices() {
  try {
    await api.get(`auth/me/logout-from-all-other-devices/`);
  } catch (error) {
    console.log(error);
  }
}

export async function saveDeviceToken(data: SaveDeviceTokenPayload) {
  try {
    await api.post(`/auth/me/device-token/save-token`, data);
  } catch (error: unknown) {
    throw error;
  }
}

export async function prepareResetPassword(data: PrepareResetPasswordPayload) {
  try {
    await api.post(`/auth/reset-password/prepare`, data);
  } catch (error: unknown) {
    throw error;
  }
}

export async function resetPassword(data: ResetPasswordPayload) {
  try {
    await api.post(`/auth/reset-password/reset`, data);
  } catch (error: unknown) {
    throw error;
  }
}
