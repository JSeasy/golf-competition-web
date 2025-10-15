import { Delete, Get, Post, Put } from '@/utils/request'


/**
* @description 查询赛程数据
*/
export const GetScheduleIdListApi = (params: { scheduleId: string }): Promise<any> => {
    return Get('/schedule/selectDataAndGroup', { params })
}

/**
* @description 注册用户接口
*/
export const SetGolfAccounts = (params: any): Promise<any> => {
    return Post('/accounts/add', { params })
}