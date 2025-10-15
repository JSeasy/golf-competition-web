import { Delete, Get, Post, Put } from '@/utils/request'

import { TAccountList, TUserList } from './typing'

// /**
//  * @description 列表查询
//  */
// export const GetListApi = (params: TAccountList): Promise<any> => {
//   return Get('/hzy-admin/tb/gamelt/getGameList', { params })
// }
// /**
//  * @description 新增
//  */
// export const PostAddListApi = (params: TAccountList): Promise<any> => {
//   return Post('/hzy-admin/tb/gamelt', { params })
// }

// /**
//  * @description 修改
//  */
// export const PutUpdateListApi = (params: any): Promise<any> => {
//   return Put('/hzy-admin/tb/gamelt', { params })
// }

// /**
//  * @description 删除
//  */
// export const DeleteListApi = (params: number[]): Promise<any> => {
//   return Delete('/hzy-admin/tb/gamelt', { params })
// }

// /**
//  * @description 获取所有账户列表
//  */
// export const GetAccountNameApi = (): Promise<any> => {
//   return Get('/hzy-admin/tb/account/getAccountName')
// }

// /**
//  * @description 获取游戏下拉列表
//  */
// export const GetGameSelectDataApi = (): Promise<any> => {
//   return Get('/hzy-admin/tb/game/getGameName')
// }

// /**
//  * @description 获取游戏规则列表
//  */
// export const GetGameRuleListApi = (params:any): Promise<any> => {
//   return Get('/hzy-admin/tb/gamerule/page', params)
// }

// /**
//  * @description 新增游戏规则列表
//  */
// export const PostGameRuleListApi = (params:any): Promise<any> => {
//   return Post('/hzy-admin/tb/gamerule', { params })
// }

// /**
//  * @description 修改游戏规则列表
//  */
// export const PutGameRuleListApi = (params:any): Promise<any> => {
//   return Put('/hzy-admin/tb/gamerule', { params })
// }

// /**
//  * @description 删除游戏规则列表
//  */
// export const DeleteGameRuleListApi = (params:any): Promise<any> => {
//   return Delete('/hzy-admin/tb/gamerule', params)
// }







/**
 * @description 获取赛事列表数据
 */
export const GetUserListApi = (params: TAccountList): Promise<any> => {
  return Get('/sysUser/pageSelect', { params })
}


/**
* @description 添加赛事数据
*/
export const PostAddUserListApi = (params: TUserList): Promise<any> => {
  return Post('/sysUser/add', { params })
}

/**
* @description 查询赛事数据
*/
export const GetUserIdListApi = (params: { id: string }): Promise<any> => {
  return Get('/sysUser/select', { params })
}

/**
* @description 修改赛事数据
*/
export const PostUpdateUserApi = (params: TUserList): Promise<any> => {
  return Post('/sysUser/update', { params })
}

/**
* @description 删除赛事数据
*/
export const DeleteUserListApi = (params: number[]): Promise<any> => {
  return Delete('/sysUser/delete', { params })
}

/**
* @description 根据赛事查分组
*/
export const GetByLeagueIdGroupApi = (params: { pageSize: number, pageNum: number, leagueId: number }): Promise<any> => {
  return Get('/group/pageSelectByLeagueId', { params })
}



/**
* @description 解除锁定
*/
export const GetRelieveLockApi = (): Promise<any> => {
  return Get('/app/unLockPlayer')
}
