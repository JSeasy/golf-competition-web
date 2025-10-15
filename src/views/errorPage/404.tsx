import { Result } from "antd"

const NoFound=()=>{
  return(
    <>
    <Result status='404' title='404' subTitle='对不起，没有找到！'/>
    </>
  )
}
export default NoFound