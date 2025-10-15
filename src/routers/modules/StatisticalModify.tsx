import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const StatisticalModify=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/statisticalModification',
        element:lazyLoad(React.lazy(()=>import("@/views/StatisticalModify")))
      }

    ]
  }
  
]

export default StatisticalModify