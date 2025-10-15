import { Delete, Get, Post, Put } from '@/utils/request'

import { TAccountList, TStatisticalModifyList } from './typing'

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
 * @description 获取统计列表数据
 */
export const GetStatisticalModifyListApi = (params: { leagueId: any, scheduleId: number, pageNum: number, pageSize: number }): Promise<any> => {
  return Post('/api/getHolesScore', { params })
}
/**
 * @description 获取赛程赛季统计列表数据
 */
export const GetStatisticalSeasonListApi = (params: { leagueId: any, scheduleId: number }): Promise<any> => {
  return Post('/api/getPlayerStatistics', { params })
}


/**
 * @description 根据赛事查赛程
 */
export const GetScheduleAsMatchListApi = (params: { id: number }): Promise<any> => {
  return Get('/schedule/selectByLeagueId', { params })
}



/**
* @description 添加赛事数据
*/
export const PostAddStatisticalModifyListApi = (params: TStatisticalModifyList): Promise<any> => {
  return Post('/StatisticalModify/add', { params })
}

/**
* @description 查询赛事数据
*/
export const GetStatisticalModifyIdListApi = (params: { id: string }): Promise<any> => {
  return Get('/StatisticalModify/select', { params })
}


/**
* @description 修改赛事数据
*/
export const UpdateStatisticalModifyListApi = (params: any): Promise<any> => {
  return Post('/app/updateHolesScore', { params })
}


/**
* @description 根据赛事查分组
*/
export const GetByLeagueIdGroupApi = (params: { pageSize: number, pageNum: number, leagueId: any }): Promise<any> => {
  return Get('/group/pageSelectByLeagueId', { params })
}








/**
* @description 修改赛事数据
*/
export const PostUpdateStatisticalModifyApi = (params: TStatisticalModifyList): Promise<any> => {
  return Post('/StatisticalModify/update', { params })
}

/**
* @description 删除赛事数据
*/
export const DeleteStatisticalModifyListApi = (params: number[]): Promise<any> => {
  return Delete('/StatisticalModify/delete', { params })
}



/**
* @description 删除洞数据
*/
export const DdelelteScoreAndRankApi = (params: any[]): Promise<any> => {
  return Post('/app/delelteScoreAndRank', { params })
}


/**
* @description 根据赛事查分组
*/
export const getUnificationDataApi = (params: any): Promise<any> => {
  return Get('/getUnificationData', { params })
}
