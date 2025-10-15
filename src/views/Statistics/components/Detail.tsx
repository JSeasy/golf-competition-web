import { Button, Carousel } from "antd";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GetShowBoarApi } from "../common/services";
import "./Statistics.css";


const DataStatistics = () => {
  const navigate = useNavigate();
  const [dataList, setDataList] = useState<any>();
  const [color, setColor] = useState("red");
  const location = useLocation();
  const [pageNum, setPageNum] = useState(1);
  const [tatalPage, setTatalPage] = useState(1);
  const { leagueId, scheduleId, row } = location.state || {};
  let advertisingData = [
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
    {
      text: '安踏体育',
      src: 'https://pic1.zhimg.com/v2-7d076e0447c37124e7c67d37a46510f0_b.jpg'
    },
  ]


  useEffect(() => {
    if (!leagueId || !scheduleId) {
      navigate("/statistics");
    }
    handleGetDataList();
    const timeIntervalId = setInterval(() => {
      handleGetDataList();
    }, 20000);
    // 动画闪烁
    const colors = ["#5ad692", "#C7EBD1"];
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % colors.length;
      setColor(colors[index]);
    }, 700);
    return () => {
      clearInterval(timeIntervalId);
      clearInterval(interval);
    };

  }, [pageNum]);

  useEffect(() => {
    const timePaging = setInterval(() => {
      const screenHeight = window.innerHeight - 530;
      console.log(window.innerHeight)
      // const rowsToShow = Math.floor(screenHeight / 40);
      let page = pageNum + 1;
      // console.log(page,tatalPage,rowsToShow,Math.ceil(tatalPage / rowsToShow))
      if (page > Math.ceil(tatalPage / Number(row))) {
        page = 1;
      }
      setPageNum(page);
    }, 30000);
    return () => {
      clearInterval(timePaging);
    };
  }, [tatalPage, pageNum]);

  const handleGetDataList = async () => {
    try {
      const { status, data } = await GetShowBoarApi({
        leagueId: leagueId,
        scheduleId: scheduleId,
        pageNum: pageNum,
        pageSize: row,
      });
      if (status === 200) {
        data["list"] = data.pageInfo.list;
        setDataList(data);
        setTatalPage(data.pageInfo.totalItems);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const calculateGroupNameCounts = (list: any[]) => {
    const groupCounts: { [key: string]: number } = {};
    list.forEach((item) => {
      if (groupCounts[item.group]) {
        groupCounts[item.group]++;
      } else {
        groupCounts[item.group] = 1;
      }
    });
    return groupCounts;
  };

  const groupNameCounts = dataList?.list
    ? calculateGroupNameCounts(dataList.list)
    : {};

  const handleback = () => {
    navigate("/statistics", {
      state: { leagueId: leagueId, scheduleId: scheduleId },
    });
  };

  // 设置隔组变色
  const getPlayerColor = (groupIndex: any) => {
    const colors = ["#caf5d9", "#C3EEF5"]; // 两种颜色
    return colors[groupIndex % 2]; // 根据组的索引返回颜色
  };

  let currentGroupIndex = -1;

  const chunkArray = (array: any, size: any) => {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  };

  const groupedAdvertisingData = chunkArray(advertisingData, 10);
  return (
    <>
      <div style={{ padding: "20px", boxSizing: "border-box" }}>
        <div className="title">
          <div className="back">
            <img
              style={{ width: '40px' }}
              src="https://s1.4sai.com/src/img/png/ab/abe31e8bd8af44d5bfbbabeaab5333e3.png?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=1735488000&token=1srnZGLKZ0Aqlz6dk7yF4SkiYf4eP-YrEOdM1sob:N6La9-b0yK3plRm95udBRigP7YU="
              alt=""
              onClick={() => handleback()}
            />
          </div>
          {dataList?.leagueName}
        </div>
        <div className="statistical-content">
          <div className="statistical-rankings">
            <table className="statistics-table">
              <thead>
                <tr>
                  <th style={{ height: "80px" }} rowSpan={2}>
                    排行榜
                  </th>
                </tr>
              </thead>
              <tbody>
                {dataList?.playerBoard && dataList?.playerBoard.list.length ? (
                  dataList?.playerBoard.list.map((item: any, index: number) => (
                    <tr key={index}>
                      <td className="rankings">
                        <span style={{ marginRight: "20px", color: "#526377" }}>
                          {item.order}
                        </span>
                        <img
                          style={{
                            width: "26px",
                            verticalAlign: "sub",
                            marginRight: "10px",
                          }}
                          src={item.nationalFlag}
                        />
                        <span>
                          {item.name}(
                          {item.sex === "1" ? (
                            // <img
                            //   style={{ width: "13px", verticalAlign: "middle" }}
                            //   src="../../../image/male.png"
                            //   alt="男"
                            // />
                            <span>男</span>
                          ) : (
                            // <img
                            //   style={{ width: "15px", verticalAlign: "middle" }}
                            //   src="../../../image/female.png"
                            //   alt="女"
                            // />
                            <span>女</span>
                          )}
                          )
                        </span>
                        <span
                          style={{ float: "right", color: "rgb(8 152 19)" }}
                        >
                          {item.score}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4}>暂无数据</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="statistical-achievements">
            <table className="statistics-table">
              <thead>
                <tr>
                  <th rowSpan={2}>组</th>
                  <th rowSpan={2}>球员</th>
                  <th rowSpan={2} style={{ padding: '5px' }}>状态</th>
                  {dataList?.holeList.map((item: any, index: number) =>
                    index < 9 ? <th key={item.id}>{item.holeNumber}</th> : null
                  )}
                  <th>OUT</th>
                  {dataList?.holeList.map((item: any, index: number) =>
                    index >= 9 ? <th key={item.id}>{item.holeNumber}</th> : null
                  )}
                  <th>IN</th>
                  <th rowSpan={2}>当天成绩</th>
                  <th rowSpan={2}>总成绩</th>
                </tr>
                <tr>
                  {dataList?.holeList.map((item: any, index: number) =>
                    index < 9 ? (
                      <th className="holeNumber" key={item.id}>
                        {item.par}
                      </th>
                    ) : null
                  )}
                  <th className="holeNumber">{dataList?.outPar}</th>
                  {dataList?.holeList.map((item: any, index: number) =>
                    index >= 9 ? (
                      <th className="holeNumber" key={item.id}>
                        {item.par}
                      </th>
                    ) : null
                  )}
                  <th className="holeNumber">{dataList?.inPar}</th>
                </tr>
              </thead>
              <tbody>
                {dataList?.list && dataList.list.length > 0 ? (
                  dataList.list.map((item: any, index: number) => {
                    const prevItem = dataList.list[index - 1];
                    const shouldRenderGroupName =
                      index === 0 || prevItem.group !== item.group;

                    // 更新当前组索引
                    if (shouldRenderGroupName) {
                      currentGroupIndex++;
                    }

                    return (
                      <tr key={index}>
                        {shouldRenderGroupName && (
                          <td rowSpan={groupNameCounts[item.group]}>
                            {item.group}
                          </td>
                        )}
                        <td
                          className="playerName"
                          style={{
                            backgroundColor: getPlayerColor(currentGroupIndex),
                          }}
                        >
                          <img
                            style={{
                              width: "26px",
                              verticalAlign: "sub",
                              marginRight: "3px",
                            }}
                            src={item.nationalFlag}
                          />
                          {item.name}
                          {item.sex === "1" ? (
                            // <img
                            //   style={{
                            //     width: "13px",
                            //     verticalAlign: "middle",
                            //     float: "right",
                            //   }}
                            //   src="../../../image/male.png"
                            //   alt="男"
                            // />
                            <span>(男)</span>
                          ) : (
                            // <img
                            //   style={{
                            //     width: "15px",
                            //     verticalAlign: "middle",
                            //     float: "right",
                            //   }}
                            //   src="../../../image/female.png"
                            //   alt="女"
                            // />
                            <span>(女)</span>
                          )}
                        </td>
                        <td
                          className="status"
                          style={{ padding: '5px !important' }}
                          dangerouslySetInnerHTML={{ __html: item.status }}
                        />
                        {item.holeAndScore &&
                          item.holeAndScore.map((i: any, index1: number) =>
                            index1 < 9 ? (
                              <td
                                className={
                                  Number(item.nextHoleNumber) === index1 + 1
                                    ? "highlight"
                                    : "holeScore"
                                }
                                style={{
                                  background:
                                    Number(item.nextHoleNumber) === index1 + 1 && item.isFocus
                                      ? color
                                      : "",
                                }}
                                key={index1}
                              >
                                {i}
                              </td>
                            ) : null
                          )}
                        <td className="out-in">{item.outScore}</td>
                        {item.holeAndScore &&
                          item.holeAndScore.map((i: any, index1: number) =>
                            index1 >= 9 ? (
                              <td
                                className={
                                  Number(item.nextHoleNumber) === index1 + 1
                                    ? "highlight"
                                    : "holeScore"
                                }
                                style={{
                                  background:
                                    Number(item.nextHoleNumber) === index1 + 1 && item.isFocus
                                      ? color
                                      : "",
                                }}
                                key={index1}
                              >
                                {i}
                              </td>
                            ) : null
                          )}
                        <td className="out-in">{item.inScore}</td>
                        <td>{item.todayTotalScore}</td>
                        <td className="totalScore">{item.allTotalScore}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={29}>暂无数据</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>


      {/* <div style={{position:'fixed',left:'0',bottom:'0',width:'100%',height:'150px',background:'#f1f5f5',paddingTop:'10px'}}>
      <Carousel autoplay autoplaySpeed={10000}>
        {groupedAdvertisingData.map((group, index) => (
          <div>
 <div key={index} style={{ display: "flex", justifyContent: "center" }}>
            {group.map((ad, adIndex) => (
              <div key={adIndex} style={{ textAlign: "center" ,margin:'0 10px'}}>
                <img
                  src={ad.src}
                  alt={ad.text}
                  style={{ width: "150px", height: "95px" }}
                />
                <p style={{color:'#526377'}}>{ad.text}</p>
              </div>
            ))}
          </div>
          </div>
         
        ))}
      </Carousel>
      </div> */}

    </>
  );
};

export default DataStatistics;
