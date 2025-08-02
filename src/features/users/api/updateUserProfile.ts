import api from "../../../api/axios";
import type { Error, Result } from "../../../types/apiResult";
import type { UserProfileUpdateRequest } from "../types";

export const updateUserProfile = async (
  data: UserProfileUpdateRequest
): Promise<Result | Error> => {
  try {
    const response = await api.post<Result>(
      "identity/api/v1/users/profile",
      data
    );
    return response.data;
  } catch (error: any) {
    if (error.response?.data) {
      return error.response.data as Error;
    }
    return {
      type: "https://httpstatuses.com/500",
      title: "Internal Server Error",
      status: 500,
      detail: "An unexpected error occurred while trying to update profile.",
      instance: "/users/profile",
      requestId: "N/A",
      traceId: "N/A",
      errors: [
        {
          code: "ProfileUpdateFailed",
          description:
            "Unable to complete profile update. Please try again later.",
          type: "ClientError",
          value: null,
        },
      ],
    };
  }
};
