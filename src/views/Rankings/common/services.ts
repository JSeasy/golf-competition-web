import { Delete, Get, Post, Put } from '@/utils/request'

  /**
 * @description 根据赛程查赛事接口
 */
   export const GetScheduleList = (params: {id:number}): Promise<any> => {
    return Get('/schedule/selectByLeagueId', { params })
  }

  /**
 * @description 获取赛事列表数据
 */
    export const GetMatchListApi = (params: TAccountList): Promise<any> =>{
      return Get('/league/pageSelect', { params })
    }
  
      /**
 * @description 获取赛事列表数据
 */
        export const GetRowApi = (params: {type:number}): Promise<any> =>{
          return Get('/dictionary/selectByType', { params })
        }
   