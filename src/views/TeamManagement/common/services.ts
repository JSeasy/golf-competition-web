import { Delete, Get, Post, Put } from '@/utils/request'

import { TAccountList, TCourtList } from './typing'

/**
 * @description 新建团队列表
 */
  export const GetCourtListApi = (params: TAccountList): Promise<any> =>{
    return Get('/team/pageSelect', { params })
  }


/**
 * @description 领队姓名
 */
 export const GetObjNameListApi = (params: string): Promise<any> =>{
    return Get('/player/selectByObscureName', { params })
  }


    /**
 * @description 添加团队管理
 */
    export const PostAddTeamManagementApi = (params: any): Promise<any> => {
      return Post('/team/add', { params })
    }

          /**
 * @description 修改团队管理
 */
   export const PostUpdateTeamManagementApi = (params: any): Promise<any> => {
    return Post('/team/update', { params })
  }

    /**
 * @description 删除团队管理
 */
export const DeleteCourtTeamManagementApi = (params: []): Promise<any> => {
  return Delete('/team/delete', { params })
}


/**
* @description 队员姓名
*/
export const GetByPlayerNameApi = (params: { pageSize: number, pageNum: number }): Promise<any> => {
  return Get('/player/pageSelectByLeagueId', { params })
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
    

  
