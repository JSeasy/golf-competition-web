import { Delete, Get, Post, Put } from '@/utils/request'



/**
 * @description 登录
 */
  export const LoginApi = (params: {userName:string,password:string}): Promise<any> =>{
    return Get('/sysUser/login', { params })
  }
  
