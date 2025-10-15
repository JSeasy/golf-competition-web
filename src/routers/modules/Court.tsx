import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const Court=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/court',
        element:lazyLoad(React.lazy(()=>import("@/views/Court"))),
        // children:[
        //   {
        //     path:'/court/court',
        //     element:lazyLoad(React.lazy(()=>import("@/views/Court")))
        //   },
         
        // ]
      },
      {
        path:'/hole/:id/:leagueId/:courseId',
        element:lazyLoad(React.lazy(()=>import("@/views/Hole")))
      }
    ]
  }
  
]

export default Court