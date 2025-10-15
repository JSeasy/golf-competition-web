
import { useAppSelector } from '@/hooks/useStore';
import store from '@/store';
import { Navigate, useLocation } from 'react-router-dom';

// 路由守卫组件
const AuthRouter=(props:{children:JSX.Element})=>{
  const userStore = useAppSelector(state => state.user)
  const {pathname}=useLocation()
  console.log(pathname)

  // 判断是否有token
  const token=store.getState().user.token
  // 如果没有token,跳转登录页
  if(pathname==='/statistics' || pathname==='/dataStatistics' || pathname.includes('/rank/') || pathname==='/rankingsStatistics' || pathname==='/rankings'){

  }else{
    if(!token){
      if(pathname!=='/login'){
        return <Navigate to="/login" replace/>
      }else {
        return props.children
      }
    }
  }

console.log(pathname,'pathnamepathnamepathname')
  if(pathname=='/login'){
    // 跳转到系统中
    return <Navigate to ='/loading' replace/>
  }

  // 获取权限路由
  const dynmaicRouter= userStore.authRouter

  const staticRoute=['/hole','/loading','/statistics','/dataStatistics','/rank','/403','404']
  const routerList=[...dynmaicRouter,...staticRoute]
  console.log(routerList,'----',pathname)
  // if(!routerList.includes(pathname)){
  //   // 如果没有权限 跳转到403
  //   return <Navigate to="/403" replace/>
  // }

  return  props.children
}

export default AuthRouter