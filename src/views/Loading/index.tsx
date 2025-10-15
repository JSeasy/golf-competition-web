import { useAppSelector } from "@/hooks/useStore";
import store from "@/store";
import { Navigate, useNavigate } from 'react-router-dom';
const Loading=()=>{
  const userStore = useAppSelector(state => state.user)
  const authRouter=userStore.authRouter
  console.log(authRouter,'authRouter')
  return(
    <>
    {authRouter && authRouter.length>0?<Navigate to={authRouter[0]}/>:<h1>Loading...</h1>}
    </>
  )
}
export default Loading