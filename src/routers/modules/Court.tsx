import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const Court=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/court',
        element:lazyLoad(React.lazy(()=>import("@/views/Court")))
      }
    ]
  }
  
]

export default Court