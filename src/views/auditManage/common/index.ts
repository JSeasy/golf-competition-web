import { Delete, Get, Post, Put } from '@/utils/request'
import { TAccountList } from './typing'


/**
 * @description 获取审核管理列表数据
 */
export const GetAuditListApi = (params: TAccountList): Promise<any> => {
    return Get('/accounts/pageSelect', { params })
}

/**
* @description 查询赛程数据
*/
export const GetScheduleIdListApi = (params: { scheduleId: string }): Promise<any> => {
    return Get('/schedule/selectDataAndGroup', { params })
}

/**
* @description 修改审核管理列表
*/
export const UpdateAuditListApi = (params: { scheduleId: string }): Promise<any> => {
    return Post('/accounts/update', { params })
}
