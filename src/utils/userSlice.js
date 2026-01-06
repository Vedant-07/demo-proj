import { createSlice } from '@reduxjs/toolkit'

export const userSlice = createSlice({
  name: 'user',
  initialState: null,
  reducers: {
    removeUser: (state, action) => {
      return null
    },
    addUser: (state, action) => {
      return action.payload
    },
  },
})

export const { addUser,removeUser } = userSlice.actions

export default userSlice.reducer