import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: null,
  profile: {
    name: "",
    email: "",
    father: "",
    contact: "",
    address: "",
    gender: "",
    class: "",
    field:"",
    age: "",
    role:"",
    subRole:"",
    regNumber:"",
  },
  isAuthenticated: false,
 };

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action) {
      state.id = action.payload.id;
      state.profile = action.payload.profile;
      state.isAuthenticated = true;
    },
    clearUser(state) {
      state.id = null;
      state.profile = initialState.profile;
      state.isAuthenticated = false;
    },
    updateUserProfile(state ,action){
      state.profile={
        ...state.profile,
        ...action.payload,
      }
    }
  },
});

export const { setUser, clearUser, updateUserProfile } = userSlice.actions;
export const checkIsAuthenticated= (state) => state.user.isAuthenticated
export const getUserDetail= (state) => state.user.profile
export const getUserRole= (state) => state.user.profile?.role
export const getUserSubRole= (state) => state.user.profile?.subRole
export const getUserId= (state) => state.user.id

export default userSlice.reducer;
