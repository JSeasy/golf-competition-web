import { Delete, Get, Post, Put } from '@/utils/request'
import { TForgetList } from './typing'

/**
* @description 修改审核管理列表
*/
export const UpdateForgetPassApi = (params: any): Promise<any> => {
    return Post('/accounts/forget', { params })
}
