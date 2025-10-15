import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const Schedule=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/schedule',
        element:lazyLoad(React.lazy(()=>import("@/views/Schedule")))
      },
      {
        path:'/sort/:id',
        element:lazyLoad(React.lazy(()=>import("@/views/Sort")))
      }
    ]
  }
  
]

export default Schedule