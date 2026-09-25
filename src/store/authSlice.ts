import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, User } from "../types/auth";
import type { RootState } from "./store";

const savedUser = sessionStorage.getItem("user");

const initialState: AuthState = {
    user: savedUser ? (JSON.parse(savedUser) as User) : null,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers:{
        login: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            sessionStorage.setItem("user", JSON.stringify(action.payload))
        },
        logout:(state)=>{
            state.user = null;
            sessionStorage.removeItem("user")
        }
    }
})

export const {login, logout} = authSlice.actions;
export const selectUser = (state: RootState) => state.auth.user;
export default authSlice.reducer;