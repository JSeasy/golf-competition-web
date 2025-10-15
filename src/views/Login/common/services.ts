import { Delete, Get, Post, Put } from '@/utils/request'



/**
 * @description 登录
 */
  export const LoginApi = (params: {userName:string,password:string,captcha:string}): Promise<any> =>{
    return Get('/sysUser/loginWeb', { params })
  }

  /**
 * @description 获取验证码
 */
    export const GetCaptcha = (): Promise<any> =>{
      return Get('/sysUser/captcha')
    }

  
