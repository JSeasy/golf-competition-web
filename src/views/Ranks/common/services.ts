import { Delete, Get, Post, Put } from '@/utils/request'







/**
* @description 获取排名列表
*/
export const PostGetRankList = (params: any): Promise<any> => {
  return Post('/api/getPlayerAllData', { params })
}


/**
* @description 根据赛事查赛程
*/
export const GetScheduleList = (params: any): Promise<any> => {
  return Get('/schedule/selectByLeagueId', { params })
}


/**
* @description 获取统计数据
*/
export const getPlayerDetail = (params: any): Promise<any> => {
  return Post('/api/getPlayerStatisticsRedis', { params })
}


/**
* @description 获取球洞以及标准杆数据
*/
export const getHoleData = (params: any): Promise<any> => {
  return Post('/api/getHolesScoreByGroupRedis', { params })
}



