import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const Personnel=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/group',
        element:lazyLoad(React.lazy(()=>import("@/views/Group")))
      }

    ]
  }
  
]

export default Personnel