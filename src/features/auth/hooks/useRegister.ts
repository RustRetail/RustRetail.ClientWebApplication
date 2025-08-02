import api from "../../../api/axios";
import type { Error, Result } from "../../../types/apiResult";
import type { RegisterRequest } from "../types";

const useRegister = async (data: RegisterRequest): Promise<Result | Error> => {
  try {
    const response = await api.post<Result>(
      "identity/api/v1/auth/register",
      data
    );
    return response.data;
  } catch (error: any) {
    if (error.response?.data) {
      return error.response.data as Error;
    }
    // Optional fallback structure
    return {
      type: "https://httpstatuses.com/500",
      title: "Internal Server Error",
      status: 500,
      detail: "An unexpected error occurred while trying to register.",
      instance: "/auth/register",
      requestId: "N/A",
      traceId: "N/A",
      errors: [
        {
          code: "RegisterFailed",
          description: "Unable to complete register. Please try again later.",
          type: "ClientError",
          value: null,
        },
      ],
    };
  }
};

export default useRegister;
