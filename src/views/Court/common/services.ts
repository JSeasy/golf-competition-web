import { Delete, Get, Post, Put } from '@/utils/request'

import { TAccountList, TCourtList } from './typing'

// /**
//  * @description 列表查询
//  */
// export const GetListApi = (params: TAccountList): Promise<any> => {
//   return Get('/hzy-admin/tb/gamelt/getGameList', { params })
// }
// /**
//  * @description 新增
//  */
// export const PostAddListApi = (params: TAccountList): Promise<any> => {
//   return Post('/hzy-admin/tb/gamelt', { params })
// }

// /**
//  * @description 修改
//  */
// export const PutUpdateListApi = (params: any): Promise<any> => {
//   return Put('/hzy-admin/tb/gamelt', { params })
// }

// /**
//  * @description 删除
//  */
// export const DeleteListApi = (params: number[]): Promise<any> => {
//   return Delete('/hzy-admin/tb/gamelt', { params })
// }

// /**
//  * @description 获取所有账户列表
//  */
// export const GetAccountNameApi = (): Promise<any> => {
//   return Get('/hzy-admin/tb/account/getAccountName')
// }

// /**
//  * @description 获取游戏下拉列表
//  */
// export const GetGameSelectDataApi = (): Promise<any> => {
//   return Get('/hzy-admin/tb/game/getGameName')
// }

// /**
//  * @description 获取游戏规则列表
//  */
// export const GetGameRuleListApi = (params:any): Promise<any> => {
//   return Get('/hzy-admin/tb/gamerule/page', params)
// }

// /**
//  * @description 新增游戏规则列表
//  */
// export const PostGameRuleListApi = (params:any): Promise<any> => {
//   return Post('/hzy-admin/tb/gamerule', { params })
// }

// /**
//  * @description 修改游戏规则列表
//  */
// export const PutGameRuleListApi = (params:any): Promise<any> => {
//   return Put('/hzy-admin/tb/gamerule', { params })
// }

// /**
//  * @description 删除游戏规则列表
//  */
// export const DeleteGameRuleListApi = (params:any): Promise<any> => {
//   return Delete('/hzy-admin/tb/gamerule', params)
// }







/**
 * @description 获取赛事列表数据
 */
  export const GetCourtListApi = (params: TAccountList): Promise<any> =>{
    return Get('/golfCourse/pageSelect', { params })
  }
  

  /**
 * @description 添加赛事数据
 */
   export const PostAddCourtListApi = (params: TCourtList): Promise<any> => {
    return Post('/golfCourse/add', { params })
  }

  /**
 * @description 查询赛事数据
 */
    export const GetCourtIdListApi = (params:{id:string} ): Promise<any> => {
      return Get('/golfCourse/select', { params })
    }

      /**
 * @description 修改赛事数据
 */
   export const PostUpdateCourtApi = (params: TCourtList): Promise<any> => {
    return Post('/golfCourse/update', { params })
  }

  /**
 * @description 删除赛事数据
 */
export const DeleteCourtListApi = (params:number[]): Promise<any> => {
  return Delete('/golfCourse/delete', { params })
}
    

  
