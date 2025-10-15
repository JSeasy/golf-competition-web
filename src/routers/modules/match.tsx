import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const Match=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/match',
        element:lazyLoad(React.lazy(()=>import("@/views/Match")))
      }
    ]
  }
  
]

export default Match