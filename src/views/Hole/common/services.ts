import { Delete, Get, Post, Put } from '@/utils/request'

import { TAccountList, THoleList } from './typing'

// /**
//  * @description 列表查询
//  */
// export const GetListApi = (params: TAccountList): Promise<any> => {
//   return Get('/hzy-admin/tb/gamelt/getGameList', { params })
// }
// /**
//  * @description 新增
//  */s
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
 * @description 根据赛程id查询球洞  

 */
  export const GetHoleListApi = (params: {scheduleId:string}): Promise<any> =>{
    return Get('/golfHole/selectByScheduleId', { params })
  }
  

  /**
 * @description 添加球洞数据
 */
   export const PostAddHoleListApi = (params: THoleList): Promise<any> => {
    return Post('/golfHole/add', { params })
  }

  /**
 * @description 查询球洞数据
 */
    export const GetHoleIdListApi = (params:{id:string} ): Promise<any> => {
      return Get('/golfHole/select', { params })
    }

      /**
 * @description 修改球洞数据
 */
   export const PostUpdateHoleApi = (params: THoleList): Promise<any> => {
    return Post('/golfHole/update', { params })
  }

  /**
 * @description 删除球洞数据
 */
export const DeleteHoleListApi = (params:number[]): Promise<any> => {
  return Delete('/golfHole/delete', { params })
}
    

  /**
 * @description 根据赛事查询球场
 */
    export const GetSelectByLeagueIdApi = (params:{id:string} ): Promise<any> => {
      return Get('/golfCourse/selectByLeagueId', { params })
    }



    
    /**
 * @description 下载模版
 */
     export const GetDownloadHoleTemplate = (): Promise<any> => {
      return Get('/golfHole/downloadTemplate', { responseType: 'blob' });
    }


  
