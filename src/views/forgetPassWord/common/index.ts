import { Delete, Get, Post, Put } from '@/utils/request'


/**
* @description 根据账号重置密码
*/
export const GetAccountsValidate = (params: any): Promise<any> => {
    return Get('/accounts/validate', { params })
}