import { Delete, Get, Post, Put } from '@/utils/request'

/**
* @description 根据赛程查赛事接口
*/
export const GetScheduleList = (params: { id: number }): Promise<any> => {
  return Get('/schedule/selectByLeagueId', { params })
}
/**
* @description 根据赛程查赛事接口
*/
export const GetShowBoarApi = (params: { leagueId: number, scheduleId: number, pageNum: number, pageSize: number }): Promise<any> => {
  return Post('/show/showBoard', { params })
}

/**
 * @description 获取组的数据
 */
export const GetPerformanceApi = (params: { leagueId: number, scheduleId: number, groupId: number }): Promise<any> => {
  return Post('/skData/getPerformance', { params })
}

/**
 * @description 获取18洞的标准杆
 */
export const GetPerformanceTitleApi = (params: { leagueId: number, scheduleId: number }): Promise<any> => {
  return Post('/skData/getPerformanceTitle', { params })
}





/**
* @description 获取赛事列表数据
*/
export const GetMatchListApi = (params: TAccountList): Promise<any> => {
  return Get('/league/pageSelect', { params })
}

/**
* @description 获取赛事列表数据
*/
export const GetRowApi = (params: { type: number }): Promise<any> => {
  return Get('/dictionary/selectByType', { params })
}


/**
* @description 获取赛程列表数据
*/
export const GetPlayerAllDataApi = (params: { leagueId: number, scheduleId: number }): Promise<any> => {
  return Post('/api/getPlayerAllData', { params })
}

/**
* @description 消息提示
*/
export const GetEventOneHole = (params: { scheduleId: number }): Promise<any> => {
  return Get('/event/checkOneHole', { params })
}


/**
* @description 确认消息提示
*/
export const GetEventCheck = (params: { id: number }): Promise<any> => {
  return Get('/event/check', { params })
}
