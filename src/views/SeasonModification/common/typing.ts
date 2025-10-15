export type TAccountList = {
  pageNum: number// 每页显示记录数
  pageSize: number, //
}

export type TState = {
  accounts: string // 账户id
  gameName: string // 游戏名称
  gameType: number // 游戏类型 1：斗地主 2：麻将
  gameStatus: number // 游戏状态 0：禁用 1：开启
  createTime: any // 创建时间
  endTime: any // 结束时间
  startTime: any // 开始时间
  updateTime: any // 修改时间
  id: number
  qrCode: string
  qrRemark: string,
  playDelay: number,
  operatingDelay: number,
  gameRule:string
}

export type TGameRuleList = {
  'id': string,
  'ruleName': string,
  'ruleRemark': string,
  'ruleType': number,
  'multiple': number,
  'multipleRule': boolean,
  'accountId': string,
  'status': boolean,
  'gameId': string,
  'createTime': string,
  'updateTime': string
}

export type TEditProps = {
  onAdd: (values: any) => any
  accountData: { label: string; value: any }[] | null
  gameData: { label: string; value: any }[] | null
}


export type TStatisticalModifyList = {
  id:string
  name:string
  location:string
  startDate:string
  endDate:string
  organizer:string
  sponsor:string
  type:string
  remark:string
}
