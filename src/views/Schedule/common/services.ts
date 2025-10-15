import { Delete, Get, Post, Put } from '@/utils/request'

import { TAccountList, TScheduleList } from './typing'


/**
 * @description 获取赛程列表数据
 */
export const GetScheduleListApi = (params: TAccountList): Promise<any> => {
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
export const GetScheduleIdListApi = (params: { scheduleId: string }): Promise<any> => {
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
export const DeleteScheduleListApi = (params: number[]): Promise<any> => {
  return Delete('/schedule/delete', { params })
}


/**
* @description 根据赛事查分组
*/
export const GetByLeagueIdGroupApi = (params: { pageSize: number, pageNum: number, leagueId: number }): Promise<any> => {
  return Get('/group/pageSelectByLeagueId', { params })
}

/**
* @description 根据赛事查人员
*/
export const GetByLeagueIdPlayerApi = (params: { pageSize: number, pageNum: number, leagueId: number }): Promise<any> => {
  return Get('/player/pageSelectByLeagueId', { params })
}


/**
* @description 根据赛事查询球场
*/
export const GetSelectByLeagueIdApi = (params: { id: string }): Promise<any> => {
  return Get('/golfCourse/selectByLeagueId', { params })
}


/**
* @description 根据赛事查赛程
*/
export const GetScheduleAsMatchListApi = (params: { id: number }): Promise<any> => {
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
export const GetLockScheduleApi = (params: { id: number, isLock: number }): Promise<any> => {
  return Get('/schedule/lockSchedule', { params })
}

/**
* @description 修改状态
*/
export const UpdateScheduleStatus = (params: any): Promise<any> => {
  return Get('player/playerScheduleStatus', { params })
}


/**
* @description 删除赛程数据
*/
export const DeleteScheduleWithdraw = (params: { playerId: number,  scheduleId: number }): Promise<any> => {
  return Delete('/deletePlayerDataForOne', { params })
}