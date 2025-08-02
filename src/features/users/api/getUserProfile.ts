import api from "../../../api/axios";
import type { Error, ValueResult } from "../../../types/apiResult";
import type { UserProfileResponse } from "../types";

export const getUserProfile = async (): Promise<
  ValueResult<UserProfileResponse> | Error
> => {
  try {
    // // Check if userId is valid uuid format
    // if (
    //   !userId ||
    //   !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    //     userId
    //   )
    // ) {
    //   throw new Error("Invalid user ID format");
    // }
    const response = await api.get<ValueResult<UserProfileResponse>>(
      `identity/api/v1/users/profile`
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
      detail:
        "An unexpected error occurred while trying to fetch user profile.",
      instance: `/users/profile`,
      requestId: "N/A",
      traceId: "N/A",
      errors: [
        {
          code: "ProfileFetchFailed",
          description: "Unable to fetch user profile. Please try again later.",
          type: "ClientError",
          value: null,
        },
      ],
    };
  }
};
