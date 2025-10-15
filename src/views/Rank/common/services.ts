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


  

