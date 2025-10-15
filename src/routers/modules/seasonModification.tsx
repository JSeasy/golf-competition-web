import lazyLoad from "@/routers/utils/lazyLoad";
import * as React from "react";
import { LayoutIndex } from "../constant";

const SeasonModification=[
  {
    element:<LayoutIndex></LayoutIndex>,
    children:[
      {
        path:'/seasonModification',
        element:lazyLoad(React.lazy(()=>import("@/views/SeasonModification")))
      }

    ]
  }
  
]

export default SeasonModification