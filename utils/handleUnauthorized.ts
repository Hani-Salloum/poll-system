"use server";

import { AxiosResponse } from "axios";
import { redirect } from "next/navigation";

export async function handleUnauthorized<T, Args extends unknown[]>(
  fn: (...args: Args) => Promise<AxiosResponse<T>>,
  ...args: Args
): Promise<T> {
  try {
    const res = await fn(...args);
    //@ts-expect-error important
    return res;
  } catch (err: any) {
    if (err.__unauthorized === true) {
      redirect("/login");
    }
    throw err;
  }
}
