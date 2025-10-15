import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export const NAMESPACE_KEY = 'user'

type State = {
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  isLogin: boolean
  username: string
  password: string
  token: string
  remember: boolean
  avatar?: string
  createTime: number
  dept: string
  deptId: number
  deptList: string
  email: string
  enabled: boolean
  licenseExpired: boolean
  nickname: string
  phone: string
  roleIdList: string
  roles: string[]
  wxBinded?: false
  userLoginInfo: {
    address: string
    device: string
    ip: string
    lastLoginTime: number
  }
  authRouter: string[]
}

const initialState: State = {
  status: 'idle',
  isLogin: false,
  username: '',
  password: '',
  token: '',
  remember: false,
  avatar: '',
  createTime: 0,
  dept: '',
  deptId: 0,
  deptList: '',
  email: '',
  enabled: false,
  licenseExpired: false,
  nickname: '',
  phone: '',
  roleIdList: '',
  roles: [],
  wxBinded: false,
  userLoginInfo: {
    address: '',
    device: '',
    ip: '',
    lastLoginTime: 0
  },
  authRouter: []
}

const { reducer, actions } = createSlice({
  name: NAMESPACE_KEY,
  initialState,
  reducers: {
    setAuthRouter (state, { payload }: PayloadAction<string[]>) {
      state.authRouter = payload
    },
    setLogin (state, { payload }: PayloadAction<string>) {
      state.token = payload
      state.isLogin = true
    },
    // setLogout (state, { payload }: PayloadAction<string>) {
    //   state.token = ''
    //   state.isLogin = false
    // }
    setLogout (state) {
      state.token = ''
      state.isLogin = false
    }
  },
  // extraReducers: {}
})

export const { setAuthRouter, setLogin, setLogout } = actions
export default reducer
