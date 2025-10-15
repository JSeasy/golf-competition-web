import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const Home=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/sys/home',
        element:lazyLoad(React.lazy(()=>import("@/views/Home")))
      }
    ]
  }
  
]

export default Home