import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const Role=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/sys/role',
        element:lazyLoad(React.lazy(()=>import("@/views/Role")))
      }
    ]
  }
  
]

export default Role