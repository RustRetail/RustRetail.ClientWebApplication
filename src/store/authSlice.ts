import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  sub: string;
  email: string;
  username: string;
  roles: string[];
  exp: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  accessToken: string | null;
  user: {
    id: string;
    email: string;
    username: string;
    roles: string[];
  } | null;
}

const token = localStorage.getItem("access-token");
let user: AuthState["user"] = null;
if (token) {
  try {
    const decodedToken = jwtDecode<JwtPayload>(token);
    user = {
      id: decodedToken.sub,
      email: decodedToken.email,
      username: decodedToken.username,
      roles: decodedToken.roles,
    };
  } catch (error) {}
}

const initialState: AuthState = {
  isAuthenticated: !!token,
  accessToken: token,
  user,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      const token = action.payload;
      try {
        const decodedToken = jwtDecode<JwtPayload>(token);
        state.isAuthenticated = true;
        state.accessToken = token;
        state.user = {
          id: decodedToken.sub,
          email: decodedToken.email,
          username: decodedToken.username,
          roles: decodedToken.roles,
        };
        localStorage.setItem("access-token", token);
      } catch (error) {
        console.error("Invalid token:", error);
      }
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.accessToken = null;
      state.user = null;
      localStorage.removeItem("access-token");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
