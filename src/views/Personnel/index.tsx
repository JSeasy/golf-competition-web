import React, { useEffect, useRef, useState } from "react";
import { Button, message, Modal, Popconfirm, Select, Space, Table, Upload, UploadProps } from "antd";
import AddEditPersonnel from "./components/addEditPersonnel";
import { DeletePersonnelListApi, GetPersonnelListApi,  GetPersonnelByLeagueIdApi, GetDownloadTemplate, OutLeagueApi } from "./common/services";
import { UploadOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";
import store from "@/store";

const Personnel = () => {
  // 定义表格数据
  const [dataSource, setDataSource] = useState([]);
  const [title, setTitle] = useState<string>("创建球员");
  const [isPersonnelVisible, setIsPersonnelVisible] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [currentId, setCurrentId] = useState<number>(NaN)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [leagueId, setLeagueId] = useState();
  const matchIdRef = useRef();
  const [fileList, setFileList] = useState();
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 500,
    total: 0,
  });
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const userStore = useAppSelector((state) => state.match);
  const buttonList = [
    {
      type: "create",
      name: "新建球员",
    },
  ];

  const columns = [
    {
      title: "名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "英文名",
      dataIndex: "enName",
      key: "enName",
    },
    {
      title: "性别",
      dataIndex: "gender",
      key: "gender",
      render: (gender) => (gender === '1' ? "男" : gender === '0' ? "女" : ""),
    },
    {
      title: "年龄",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "国籍",
      key: "country",
      dataIndex: "country",
    },
    {
      title: "省份",
      key: "province",
      dataIndex: "province",
    },
    // {
    //   title: "类型",
    //   key: "type",
    //   dataIndex: "type",
    // },
    // {
    //   title: "出生日期",
    //   key: "birth",
    //   dataIndex: "birth",
    // },
    // {
    //   title: "联系方式",
    //   key: "phone",
    //   dataIndex: "phone",
    // },
    {
      title: "所属俱乐部",
      key: "club",
      dataIndex: "club",
    },
    {
      title:"所属赛事",
      key:"leagueName",
      dataIndex: "leagueName",
    },
    {
      title:"设备号",
      key:"deviceId",
      dataIndex: "deviceId",
    },
    {
      title: "职业状态",
      key: "statusName",
      dataIndex: "statusName",
    },
    // {
    //   title: "世界排名",
    //   key: "worldRank",
    //   dataIndex: "worldRank",
    // },
    // {
    //   title: "参赛次数",
    //   key: "participations",
    //   dataIndex: "participations",
    // },
    // {
    //   title: "奖项记录",
    //   key: "awards",
    //   dataIndex: "awards",
    // },
    // {
    //   title: "平均杆数",
    //   key: "avgPar",
    //   dataIndex: "avgPar",
    // },
    {
      title: "备注",
      key: "remark",
      dataIndex: "remark",
    },
    {
      title: "操作",
      key: "action",
      render: (_, record:any) => (
        <Space size="middle">
           {
            record.isOut===1?<Popconfirm title="警告" description="是否退赛？" onConfirm={() => handleRetired(record.id,record.leagueId)}>
            <a type="primary">退赛</a>
          </Popconfirm>:<a style={{pointerEvents: 'none'}}>已退赛</a>
          }
          <a onClick={() => handleEdit(record.id)}>编辑</a>
          <Popconfirm title="警告" description="是否删除？" onConfirm={() => handleDelate(record.id)}>
            <a type="primary">删除</a>
          </Popconfirm>  
        </Space>
      ),
    },
  ];

  // 获取球员数据
  useEffect(() => {
    dispatch(getMatchList());
    handleGetPersonnelList(pagination.current, pagination.pageSize);
  }, []);

  // 获取球员数据
  const handleGetPersonnelList = async (pageNum:number,pageSize:number) => {
    try {
      
      if(matchIdRef.current){
        handleMatchChange(matchIdRef.current)
        return
      }
      setLoading(true);
      const { data } = await GetPersonnelListApi({
        pageNum,// 当前页码，从1开始 
        pageSize // 每页显示记录数
      });
      setDataSource(data.list);
      setPagination({
        current: data.pageNum,
        pageSize: data.pageSize,
        total:data.total
      })
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

    // 分页
    const handleTableChange = (pagination:any) => {
      handleGetPersonnelList(pagination.current, pagination.pageSize);
      setPagination(pagination);
    };

  // 新建球员
  const handleCreatPersonnel = () => {
    setTitle("创建球员");
    setCurrentId(NaN)
    setIsPersonnelVisible(true);
  };

  // 修改弹窗状态
  const handleUpdateVisible = (value: boolean, type: string) => {
    setIsPersonnelVisible(value);
    handleGetPersonnelList(pagination.current, pagination.pageSize);
  };

  // 編輯
  const handleEdit=(id:number)=>{
    setTitle("编辑球员");
    setCurrentId(id)
    setIsPersonnelVisible(true);
  }

  // 刪除
  const handleDelate=async(id:number)=>{
    // console.log(selectedRowKeys,'---')
    try{
       await DeletePersonnelListApi([id])
       message.success('删除成功')
       handleGetPersonnelList(pagination.current, pagination.pageSize);
    }catch(error){
      console.log(error)
    }
 
  }
  const handleRetired=async(id:number,leagueId:number)=>{
    try{
       const {status}=await OutLeagueApi({playerId:id,leagueId})
       if(status===200){
        message.success('退赛成功')
        handleGetPersonnelList(pagination.current, pagination.pageSize);
       }

    }catch(error){
      console.log(error)
    }
  }


 

  const onSelectChange = (selectedRowKeys: string[]) => {
    setSelectedRowKeys(selectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };




  const beforeUpload = (file) => {
    if (!leagueId) {
      message.error("请先选择赛事!");
      return
    }
    const isJpgOrPng = !file.type.startsWith("image/");
    if (!isJpgOrPng) {
      message.error("只能上传文件!");
      return
    }
    // const isLt2M = file.size / 1024 / 1024 < 2;
    // if (!isLt2M) {
    //   message.error('Image must smaller than 2MB!');
    // }
    // return isJpgOrPng && isLt2M;
    return isJpgOrPng;
  };

  const props: UploadProps = {
    name: "file",
    action: `${import.meta.env.VITE_API_URL}/player/batchEnterPlayer `,
    headers: {
      authorization: "authorization-text",
      token:store.getState().user.token
    },
    data: {
      leagueId: Number(leagueId), // 静态参数
    },
    beforeUpload: beforeUpload, // 添加文件校验
    onChange(info) {
      if (info.file.status !== "uploading") {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === "done") {
        message.success(`${info.file.name} 文件导入成功`);
        // 清除已上传的文件列表
        setFileList(info.fileList);
      } else if (info.file.status === "error") {
        message.error(`${info.file.name} 文件导入失败`);
        // 清除已上传的文件列表
        setFileList([]);
      } else {
        // 更新文件列表
        setFileList(info.fileList);
      }
     
    },
    multiple: false, // 禁止多文件上传
    maxCount: 1, // 限制最多只能上传一个文件
    fileList, // 绑定 fileList
  };
  // 导入
  const handleImport = () => {
    setIsModalOpen(true);
  };
  // 确认导入
  const handleImportOk = () => {
    handleGetPersonnelList(pagination.current, pagination.pageSize);
    // window.location.reload()
    setIsModalOpen(false);
    setFileList([]);
    setLeagueId('');
  };
  // 取消导入
  const handleImportCancel = () => {
    window.location.reload()
    setIsModalOpen(false);
    setFileList([]);
    setLeagueId('');
  };

  // 选择球场
  const handleCourtChange = (value) => {
    setLeagueId(value);
  };


  const handleMatchChange=async(value:any)=>{
    matchIdRef.current = value;
    try{
      setLoading(true);
      const {data,status}= await GetPersonnelByLeagueIdApi({
        pageNum:pagination.current,// 当前页码，从1开始 
        pageSize:pagination.pageSize,// 每页显示记录数
        leagueId:value
      });
      if(status===200){
        setDataSource(data.list);
        setPagination({
          current: data.pageNum,
          pageSize: data.pageSize,
          total:data.total
        })
        setLoading(false);
      }
    }catch(error){
      console.log(error)
    }
   
  } 

// 下载模版
const handleDownloadTemplate = async () => {
  try {
    const response = await GetDownloadTemplate();

    if (response) {
      const url = window.URL.createObjectURL(new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', '球员录入模版.xlsx'); // 设置下载文件名
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  } catch (error) {
    console.error('下载模版失败:', error);
    message.error('下载模版失败');
  }
}
  return (
    <>
      <Space style={{width:'100%',display:'flex',justifyContent:"space-between"}}>
        <div>
        {buttonList.map((item, index) => (
          <Button onClick={handleCreatPersonnel} type="primary" key={index}>
            {item.name}
          </Button>
        ))}

        <Select 
          style={{ width: 300,marginLeft:'20px' }}
          showSearch
          placeholder="赛事名称"
          optionFilterProp="children"
          onChange={handleMatchChange}
          options={userStore.matchList}
        />
        </div>
        <div>
        <Button
          type="primary"
          onClick={handleDownloadTemplate}
          style={{ marginRight: "30px" }}
        >
          下载模版
        </Button>
       
                     <Button
          type="primary"
          onClick={handleImport}
          style={{ marginRight: "30px" }}
        >
          批量导入
        </Button>
        </div>
        
      </Space>

      <Table
        columns={columns}
        dataSource={dataSource}
        rowSelection={rowSelection}
        rowKey={(record) => record.id}
        pagination={pagination}
        loading={loading}
        onChange={handleTableChange}
      />

<Modal
        title="批量导入"
        open={isModalOpen}
        onOk={handleImportOk}
        onCancel={handleImportCancel}
      >
        <div style={{marginBottom:'40px'}}>
          请先选择赛事:
          <Select
            style={{ width: 300,marginLeft:'20px'}}
            onChange={handleCourtChange}
            options={userStore.matchList}
          />
        </div>

         <div >
         <span style={{ marginRight:'20px'}}>请选择要导入的文件:</span>
         <Upload {...props}  disabled={leagueId?false:true}>
           <Button icon={<UploadOutlined />}>Click to Upload</Button>
         </Upload>
       </div>
      </Modal>

      <AddEditPersonnel
        isPersonnelVisible={isPersonnelVisible}
        id={currentId}
        title={title}
        handleUpdateVisible={handleUpdateVisible}
      />
    </>
  );
};

export default Personnel;
