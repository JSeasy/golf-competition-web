import { Navigate } from "react-router-dom";
import lazyLoad from '@/routers/utils/lazyLoad'
import { useRoutes } from 'react-router-dom';
import * as React from "react";
import { RouteObject } from "./interface";
import NoPermission from '@/views/errorPage/403'
import NoFound from '@/views/errorPage/404'
import { LayoutIndex } from "./constant";

// 导入modules文件夹下的所有路由文件
const metaRouters = import.meta.glob('./modules/*.tsx', { eager: true })

// 处理路由
export const routerArray: RouteObject[] = []
Object.keys(metaRouters).forEach((item: string) => {
  Object.keys(metaRouters[item] as any).forEach(key => {
    routerArray.push(...(metaRouters[item] as any)[key])
  })
})


export const rootRouter = [
  {
    path: '/',
    element: <Navigate to="/login" />
  },
  {
    path: '/login',
    element: lazyLoad(React.lazy(() => import('@/views/Login'))),
    meta: {
      requireAuth: false,
      toitle: "登录",
      key: 'login'
    }
  },
  {
    element: <LayoutIndex />,
    meta: {
      title: "Loading"
    },
    children: [
      {
        path: '/loading',
        element: lazyLoad(React.lazy(() => import('@/views/Loading'))),
        meta: {
          title: "Loading",
          key: 'loading'
        }
      }
    ]
  },
  ...routerArray,
  {
    path: "/rank/:leagueId",
    element: lazyLoad(React.lazy(() => import('@/views/Rank/index'))),
  },
  {
    path: "/ranks/:leagueId",
    element: lazyLoad(React.lazy(() => import('@/views/Ranks/index'))),
  },
  {
    path: "/ranks/Details/:leagueId",
    element: lazyLoad(React.lazy(() => import('@/views/Ranks/components/Details'))),
  },
  {
    path: "/statistics",
    element: lazyLoad(React.lazy(() => import('@/views/Statistics/index'))),
  },
  {
    path: "/dataStatistics",
    element: lazyLoad(React.lazy(() => import('@/views/Statistics/components/Detail'))),
  },
  {
    path: "/mobilePhone",
    element: lazyLoad(React.lazy(() => import('@/views/Mobile/index'))),
  },
  {
    path: "/forgetPassWord",
    element: lazyLoad(React.lazy(() => import('@/views/forgetPassWord/index'))),
  },
  {
    path: "/resetPassWord",
    element: lazyLoad(React.lazy(() => import('@/views/resetPassWord/index'))),
  },
  {
    path: "/rankingsStatistics",
    element: lazyLoad(React.lazy(() => import('@/views/Rankings/index'))),
  },
  {
    path: "/verification",
    element: lazyLoad(React.lazy(() => import('@/views/verification/index'))),
  },
  {
    path: "/rankings",
    element: lazyLoad(React.lazy(() => import('@/views/Rankings/components/Rankings'))),
  },
  {
    path: "/verificationRankings",
    element: lazyLoad(React.lazy(() => import('@/views/verification/components/Rankings'))),
  },
  {
    path: "/groupDetails",
    element: lazyLoad(React.lazy(() => import('@/views/Rankings/components/GroupDetails'))),
  },
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/teamManagement',
        element:lazyLoad(React.lazy(()=>import("@/views/TeamManagement/index"))),
      }
    ]
  },
  {
    path: "*",
    element: <Navigate to="/404" />
  },
  {
    path: "/404",
    element: <NoFound />
  },
  {
    path: "/403",
    element: <NoPermission />
  },

]

const Router = () => {
  const routes = useRoutes(rootRouter)
  return routes
}
export default Router