import { Delete, Get, Post, Put } from '@/utils/request'

import { TAccountList, TScheduleList } from './typing'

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
 * @description 获取赛程列表数据
 */
  export const GetScheduleListApi = (params: TAccountList): Promise<any> =>{
    return Get('/schedule/pageSelect', { params })
  }
  

  /**
 * @description 添加赛程数据
 */
   export const PostAddScheduleListApi = (params: any): Promise<any> => {
    return Post('/schedule/add', { params })
  }

    /**
 * @description 复用赛程数据
 */
     export const PostCupyScheduleListApi = (params: any): Promise<any> => {
      return Post('/golfHole/reuseHole', { params })
    }
  

  /**
 * @description 查询赛程数据
 */
    export const GetScheduleIdListApi = (params:{scheduleId:string} ): Promise<any> => {
      return Get('/schedule/selectDataAndGroup', { params })
    }

      /**
 * @description 修改赛程数据
 */
   export const PostUpdateScheduleApi = (params: any): Promise<any> => {
    return Post('/schedule/add', { params })
  }

  /**
 * @description 删除赛程数据
 */
export const DeleteScheduleListApi = (params:number[]): Promise<any> => {
  return Delete('/schedule/delete', { params })
}


  /**
 * @description 根据赛事查分组
 */
    export const GetByLeagueIdGroupApi = (params:{pageSize:number,pageNum:number,leagueId:number} ): Promise<any> => {
      return Get('/group/pageSelectByLeagueId', { params })
    }

      /**
 * @description 根据赛事查人员
 */
       export const GetByLeagueIdPlayerApi = (params:{pageSize:number,pageNum:number,leagueId:number} ): Promise<any> => {
          return Get('/player/pageSelectByLeagueId', { params })
        }


          /**
 * @description 根据赛事查询球场
 */
    export const GetSelectByLeagueIdApi = (params:{id:string} ): Promise<any> => {
      return Get('/golfCourse/selectByLeagueId', { params })
    }


 /**
 * @description 根据赛事查赛程
 */
   export const GetScheduleAsMatchListApi = (params: {id:number}): Promise<any> =>{
      return Get('/schedule/selectByLeagueId', { params })
    }





    
      /**
 * @description 修改出场顺序
 */
   export const PostUpdateOrderpi = (params: any): Promise<any> => {
    return Post('/updateList', { params })
  }


  /**
 * @description 锁定或者解除锁定
 */
    export const GetLockScheduleApi = (params: {id:number,isLock:number}): Promise<any> =>{
      return Get('/schedule/lockSchedule', { params })
    }