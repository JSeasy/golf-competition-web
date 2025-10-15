import { createSlice } from '@reduxjs/toolkit'

export interface MenuState {
  isCollapse: boolean
  menuListData: any[]
}
const initialState: MenuState = {
  isCollapse: false,
  menuListData: []
}

export const { reducer: menuReducer, actions } = createSlice({
  name: 'account',
  initialState,
  reducers: {
    setMenuListData: (state, { payload }: { payload: any[] }) => {
      console.log('[ setMenuListData ]', payload)
      state.menuListData = payload
    },
    setIsCollapse: (state, { payload }: { payload: boolean }) => {
      console.log('[ setIsCollapse ]', payload)
      state.isCollapse = payload
    }
  },
  // extraReducers: {}sss
})
export const { setMenuListData, setIsCollapse } = actions

export default menuReducer
