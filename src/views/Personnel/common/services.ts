import { Delete, Get, Post, Put } from '@/utils/request'

import { TAccountList, TPersonnelList } from './typing'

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
  export const GetPersonnelListApi = (params: TAccountList): Promise<any> =>{
    return Get('/player/pageSelect', { params })
  }


  /**
 * @description 根据赛事id获取赛事列表数据
 */
    export const GetPersonnelByLeagueIdApi = (params: any): Promise<any> =>{
      return Get('/player/pageSelectByLeagueId', { params })
    }

  

  /**
 * @description 添加赛事数据
 */
   export const PostAddPersonnelListApi = (params: TPersonnelList): Promise<any> => {
    return Post('/player/add', { params })
  }

  /**
 * @description 查询赛事数据
 */
    export const GetPersonnelIdListApi = (params:{id:string} ): Promise<any> => {
      return Get('/player/select', { params })
    }

      /**
 * @description 修改赛事数据
 */
   export const PostUpdatePersonnelApi = (params: TPersonnelList): Promise<any> => {
    return Post('/player/update', { params })
  }

  /**
 * @description 删除赛事数据
 */
export const DeletePersonnelListApi = (params:number[]): Promise<any> => {
  return Delete('/player/delete', { params })
}

  /**
 * @description 退赛
 */
  export const OutLeagueApi = (params:{playerId:number,leagueId:number} ): Promise<any> => {
    return Get('/player/outLeague', { params })
  }


  /**
 * @description 根据赛事查询球员
 */
    export const GetSelectByLeagueIdApi = (params:{leagueId:number} ): Promise<any> => {
      return Get('/player/pageSelectByLeagueId', { params })
    }
    

      /**
 * @description 获取类型和职业状态
 */
   export const GetMatchTypeApi = (params:{type:number}): Promise<any> => {
    return Get('/dictionary/selectByType', { params })
  }


    /**
 * @description 下载模版
 */
      export const GetDownloadTemplate = (): Promise<any> => {
        return Get('/player/downloadTemplate', { responseType: 'blob' });
      }
  
