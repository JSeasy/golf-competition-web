import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const Personnel=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/auditManage',
        element:lazyLoad(React.lazy(()=>import("@/views/auditManage")))
      }

    ]
  }
  
]

export default Personnel