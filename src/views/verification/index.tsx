import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { Button, message, Select } from "antd";
import styled from "styled-components";
import { GetMatchListApi, GetScheduleList,GetRowApi } from "./common/services";
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './index.css'
import { getMatchList } from '@/store/match';
const RankingsStatistics = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { leagueId, scheduleId } = location.state || {};
  const dispatch = useAppDispatch();
  const userStore = useAppSelector((state) => state.match);
  const [scheduleList,setScheduleList]=useState([])
  const [selectedLeague,setSelectedLeague]=useState<number>()
  const [selectedSchedule,setSelectedSchedule]=useState<number>()
  const [matchList,setMatchList]=useState([])
  const [row, setRow] = useState(15);
  useEffect(()=>{
    handleGetMatchList()
    getRow()
    if(leagueId && scheduleId){
      handleSelectLeague(Number(leagueId))
      setSelectedSchedule(Number(scheduleId))
    }
    
  },[])

  const getRow=async()=>{
    const { status, data } = await GetRowApi({
      type:10
    });
    if(status===200){
      setRow(Number(data[0].value))
    }
  }

  const handleGetMatchList = async () => {
    try {

      const { data ,status} = await GetMatchListApi({
        pageNum:1,// 当前页码，从1开始 
        pageSize:2000, // 每页显示记录数
      });
      if(status===200){
        setMatchList(handleLabel(data.list));
      }
    } catch (error) {
      console.log(error);
    }
  };
 

  const handleLabel = (payload: any) => {
    const object: any = [];
    for (let i = 0; i < payload?.length; i++) {
      object.push({
        label: payload[i].name,
        value: payload[i].id,
      });
    }
    return object;
  };
  // 选择赛事
  const handleSelectLeague=async(value:number)=>{
    setScheduleList([])
    setSelectedLeague(value)
    setSelectedSchedule('')
    const {status,data}=await GetScheduleList({id:value})
    if(status===200){
      setScheduleList(handleLabel(data))
    }
  }


  // 选择赛程
  const handleSelectSchedule=(value:number)=>{
      setSelectedSchedule(value)
  }

  // 进入西永
  const handleEnterSystem=()=>{
    if(!selectedLeague || !selectedSchedule){
      message.warning("请先选择赛事和赛程！");
      return
    }
    navigate('/verificationRankings', {
      state: { leagueId: selectedLeague, scheduleId: selectedSchedule ,row:row},
    });
  }
  
  return (
    <>
      <Warp>
        <div className="select">请选择赛事赛程</div>
        <Main>
          <div>
            <span style={{marginRight:'30px'}}>请选择赛事</span>
            <Select
              style={{ width: 400,height:40, marginBottom: "60px" }}
              options={matchList}
              onChange={handleSelectLeague}
              value={selectedLeague}
            />
          </div>
          <div>
            <span style={{marginRight:'30px'}}>请选择赛程</span>
            <Select
              style={{ width: 400 ,height:40,marginBottom: "100px"}}
              options={scheduleList}
              onChange={handleSelectSchedule}
              value={selectedSchedule}
            />
          </div>
          <Button style={{width: 530}} onClick={() => handleEnterSystem()}>进入排行榜页面</Button>
        </Main>
      </Warp>
    </>
  );
};
export default RankingsStatistics;

const Warp = styled.div`
  width: 100%;
  height: 100%;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  /* align-items: center; */
  background-image:url(https://img.tukuppt.com/bg_grid/00/12/22/bZu9eWJ9m4.jpg%21/fh/350);
  background-size: 100%; /* 调整背景图片的平铺百分比 */
  background-repeat: repeat; /* 设置背景图片平铺 */
  background-position: center; /* 可选：设置背景图片的位置 */

  .select{
    color: #333;
    font-size: 40px;
    font-weight: bold;
    margin-bottom: 80px;
    margin-left: 70px;

  }
`;

const Main = styled.div`
  width: 30%;
  height: 50%;
  display: flex;
  flex-direction: column;
  color:#333;
  font-size: 20px;
  margin-left: 70px;
  font-weight: bold;
  button{
    background-color: #E29D01;
    height: 60px;
    color: #fff;
    font-size: 20px;
    /* margin-left: 400px; */
  }
`;