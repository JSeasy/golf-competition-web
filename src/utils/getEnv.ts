// 加载ENV 配置文件

// export function warppEnv(envConf:Recordable):ViteEnv{
//   const ret:any={}
//   for(const envName of Object.keys(envConf)){
//     let realName=envConf[envName].replace(/\\n/g,'\n')
//     realName=realName==="true"?true:realName==='false'?false:realName
//     if(envName==='Vite_PORT'){
//       realName=Number(realName)
//     }
//     if(envName==='VITE_PROXY'){
//       try{
//         realName=JSON.parse(realName)
//       }catch(error){
//         console.log(error)
//       }
//     }
//     ret[envName]=realName
//     process.env[envName]=realName
//   }
//   return ret;
// }

export function warppEnv(envConf: Record<string, any>) {
  const ret: Record<string, any> = {}
  for (const envName of Object.keys(envConf)) {
    let realName = envConf[envName].replace(/\\n/g, '\n')
    realName = realName === "true" ? true : realName === 'false' ? false : realName
    if (envName === 'VITE_PORT') {
      realName = Number(realName)
    }
    if (envName === 'VITE_PROXY') {
      try {
        realName = JSON.parse(realName)
      } catch (error) {
        console.log(error)
      }
    }
    ret[envName] = realName
    process.env[envName] = realName
  }
  return ret
}


// export function warppEnv(env: Record<string, string>) {
//   const result: Record<string, any> = {}

//   for (const envKey in env) {
//     let envValue = env[envKey]

//     if (envValue === 'true') {
//       result[envKey] = true
//     } else if (envValue === 'false') {
//       result[envKey] = false
//     } else if (/^\d+$/.test(envValue)) {
//       result[envKey] = Number(envValue)
//     } else {
//       result[envKey] = envValue
//     }
//   }

//   return result
// }

