import api from "../../../api/axios";
import type { ValueResult, Error } from "../../../types/apiResult";
import type { LoginCredentails, LoginResponse } from "../types";

export const useLogin = async (
  data: LoginCredentails
): Promise<ValueResult<LoginResponse> | Error> => {
  try {
    const response = await api.post<ValueResult<LoginResponse>>(
      "identity/api/v1/auth/login",
      data
    );
    return response.data;
  } catch (error: any) {
    if (error.response?.data) {
      return error.response.data as Error;
    }
    console.error("Send API request error", error);
    return {
      type: "https://httpstatuses.com/500",
      title: "Internal Server Error",
      status: 500,
      detail: "An unexpected error occurred while trying to log in.",
      instance: "/auth/login",
      requestId: "N/A",
      traceId: "N/A",
      errors: [
        {
          code: "LoginFailed",
          description: "Unable to complete login. Please try again later.",
          type: "ClientError",
          value: null,
        },
      ],
    }; // Optional fallback structure
  }
};
