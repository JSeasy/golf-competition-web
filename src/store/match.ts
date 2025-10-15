import { GetMatchListApi } from '@/views/Match/common/services'
import { GetPersonnelListApi } from '@/views/Personnel/common/services'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

export const NAMESPACE_KEY = 'match'

type State = {
  matchList: string[]
  personnelList:string[]
}

const initialState: State = {
 matchList:[],
 personnelList:[]
}

// 获取所有赛事列表
export const getMatchList = createAsyncThunk('match', async () => {
  const { data } = await GetMatchListApi({
    pageNum: 1,// 当前页码，从1开始 
    pageSize: 2000, // 每页显示记录数
  });
  console.log(data,'datadatadatadata')
  return data.list
})

// 获取所有人员列表
export const getPersonnelList = createAsyncThunk('personnel', async () => {
  const { data } = await GetPersonnelListApi({
    pageNum: 1,// 当前页码，从1开始 
    pageSize: 100, // 每页显示记录数
  });
  return data.list
})





const handleLabel = (payload: any) => {
  const object: any = []
  for (let i = 0; i < payload?.length; i++) {
    object.push({
      label: payload[i].name,
      value:payload[i].id
    })
  }
  return object
}

const { reducer, actions } = createSlice({
  name: NAMESPACE_KEY,
  initialState,
  reducers: {
    setMatchList (state, { payload }: PayloadAction<string[]>) {
      state.matchList = payload
    },
    setPersonnelList (state, { payload }: PayloadAction<string[]>) {
      state.personnelList = payload
    }
  },
  extraReducers: (builder) =>{
    builder
    .addCase(getMatchList.pending, (state) => {
      // 请求进行中
    })
    .addCase(getMatchList.rejected, (state) => {
      // 请求失败
    })
    .addCase(getMatchList.fulfilled, (state, { payload }) => {
      const object = handleLabel(payload);
      state.matchList = object;
    })
    .addCase(getPersonnelList.pending, (state) => {
      // 请求进行中
    })
    .addCase(getPersonnelList.rejected, (state) => {
      // 请求失败
    })
    .addCase(getPersonnelList.fulfilled, (state, { payload }) => {
      const object = handleLabel(payload);
      state.personnelList = object;
    })
  }
})

export const { setMatchList ,setPersonnelList} = actions
export default reducer
