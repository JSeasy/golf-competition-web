import React, { useEffect, useState } from "react";
import {
  Button,
  message,
  Modal,
  Popconfirm,
  Select,
  Space,
  Table,
  Upload,
} from "antd";
import AddEditHole from "./components/addEditHole";
import {
  DeleteHoleListApi,
  GetDownloadHoleTemplate,
  GetHoleListApi,
  GetSelectByLeagueIdApi,
} from "./common/services";
import { useNavigate, useParams } from "react-router-dom";
import { styled } from "styled-components";
import { UploadOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";
import store from "@/store";

const Hole = () => {
  // 定义表格数据
  const [dataSource, setDataSource] = useState([]);
  const [title, setTitle] = useState<string>("创建球洞");
  const [isHoleVisible, setIsHoleVisible] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [currentId, setCurrentId] = useState<number>(NaN);
  const [courtList, setCourtList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const [courtId, setCourtId] = useState();
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 20,
    total: 0,
  });
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState();
  const navigate = useNavigate();

  const { id, leagueId ,courseId} = useParams();

  const buttonList = [
    {
      type: "create",
      name: "新建球洞",
    },
  ];

  const columns = [
    {
      title: "洞号",
      dataIndex: "holeNumber",
      key: "holeNumber",
    },
    {
      title: "标准杆数",
      dataIndex: "par",
      key: "par",
    },
    {
      title: "标准码数",
      dataIndex: "teeToGreenDistance",
      key: "teeToGreenDistance",
    },

    {
      title: "难度等级",
      dataIndex: "holeDifficulty",
      key: "holeDifficulty",
    },
    {
      title: "果岭坡度",
      dataIndex: "greenSlope",
      key: "greenSlope",
    },
    
    {
      title: "旗位",
      dataIndex: "flagPosition",
      key: "flagPosition",
    },
    {
      title: "所属赛事",
      dataIndex: "leagueName",
      key: "leagueName",
    },
    {
      title: "球场",
      dataIndex: "courseName",
      key: "courseName",
    },

    // {
    //   title: "发球位置",
    //   key: "teePosition",
    //   dataIndex: "teePosition",
    // },
    {
      title: "红发球台",
      dataIndex: "redDistance",
      key: "redDistance",
    },
    {
      title: "绿发球台",
      dataIndex: "greenDistance",
      key: "greenDistance",
    },
    {
      title: "蓝发球台",
      dataIndex: "blueDistance",
      key: "blueDistance",
    },
    {
      title: "白发球台",
      dataIndex: "whiteDistance",
      key: "whiteDistance",
    },
    {
      title: "黄发球台",
      dataIndex: "yellowDistance",
      key: "yellowDistance",
    },
    {
      title: "金发球台",
      dataIndex: "goldDistance",
      key: "goldDistance",
    },
    {
      title: "黑发球台",
      dataIndex: "blackDistance",
      key: "blackDistance",
    },
    {
      title: "洞杯位置",
      dataIndex: "cupPosition",
      key: "cupPosition",
    },
    // {
    //   title: "球场中心点经纬度",
    //   dataIndex: "centerPosition",
    //   key: "centerPosition",
    // },
    // {
    //   title: "距离",
    //   dataIndex: "pdistancear",
    //   key: "distance",
    // },


    // {
    //   title: "发球区到果岭距离",
    //   width:200,
    //   dataIndex: "teeToGreenDistance",
    //   key: "teeToGreenDistance",
    // },

    
    {
      title: "备注",
      key: "remark",
      dataIndex: "remark",
    },
    {
      title: "操作",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <a onClick={() => handleEdit(record.id)}>编辑</a>
          {/* <a onClick={() => handleDelate(record)}>删除</a> */}
          <Popconfirm
            title="警告"
            description="是否删除？"
            onConfirm={() => handleDelate(record.id)}
          >
            {/* <Button danger>删除</Button> */}
            <a type="primary">删除</a>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // 获取球洞数据
  useEffect(() => {
    handleGetHoleList(pagination.current, pagination.pageSize);
    handleGetSelectByLeagueId();
  }, []);

  // 获取球场信息
  const handleGetSelectByLeagueId = async () => {
    const { data, status } = await GetSelectByLeagueIdApi({
      id: leagueId,
    });
    if (status === 200) {
      setCourtList(handleLabel(data));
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
  // 获取球洞数据
  const handleGetHoleList = async (pageNum: number, pageSize: number) => {
    try {
      setLoading(true);
      const { data } = await GetHoleListApi({
        scheduleId: id,
      });
      setDataSource(data);
      // setPagination({
      //   current: data.pageNum,
      //   pageSize: data.pageSize,
      //   total:data.total
      // })
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  // 分页
  const handleTableChange = (pagination: any) => {
    handleGetHoleList(pagination.current, pagination.pageSize);
    setPagination(pagination);
  };

  // 新建球洞
  const handleCreatHole = () => {
    setTitle("创建球洞");
    setCurrentId(NaN);
    setIsHoleVisible(true);
  };

  // 修改弹窗状态
  const handleUpdateVisible = (value: boolean, type: string) => {
    setIsHoleVisible(value);
    handleGetHoleList(pagination.current, pagination.pageSize);
  };

  // 編輯
  const handleEdit = (id: number) => {
    setTitle("编辑球洞");
    setCurrentId(id);
    setIsHoleVisible(true);
  };

  // 刪除
  const handleDelate = async (id: number) => {
    // console.log(selectedRowKeys,'---')
    try {
      await DeleteHoleListApi([id]);
      message.success("删除成功");
      handleGetHoleList(pagination.current, pagination.pageSize);
    } catch (error) {
      console.log(error);
    }
  };

  const onSelectChange = (selectedRowKeys: string[]) => {
    setSelectedRowKeys(selectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const beforeUpload = (file) => {
    // if (!courtId) {
    //   message.error("请先选择球场!");
    //   return
    // }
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
    action: `${import.meta.env.VITE_API_URL}/golfHole/batchEnterHole`,
    headers: {
      authorization: "authorization-text",
      token:store.getState().user.token
    },
    data: {
      leagueId: Number(leagueId), // 静态参数
      scheduleId: Number(id), // 静态参数
      courseId: Number(courseId),
    },
    beforeUpload: beforeUpload, // 添加文件校验
    onChange(info) {
      console.log(info,'info')
      if (info.file.status !== "uploading") {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === "done") {
        console.log(info,'info111')
        if(info.file.response.status!==200){
          message.error(info.file.response.msg);
          setFileList([]);
          return
        }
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
    handleGetHoleList(pagination.current, pagination.pageSize);
    setIsModalOpen(false);
    setFileList([]);
    // setCourtId('');
  };
  // 取消导入
  const handleImportCancel = () => {
    setIsModalOpen(false);
    setFileList([]);
    // setCourtId('');
  };

  // 选择球场
  // const handleCourtChange = (value) => {
  //   setCourtId(value);
  // };

  // 下载模版
const handleDownloadTemplate = async () => {
  try {
    const response = await GetDownloadHoleTemplate();

    if (response) {
      const url = window.URL.createObjectURL(new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', '球洞录入模版.xlsx'); // 设置下载文件名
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
        <Button
          type="primary"
          onClick={() => navigate(-1)}
          style={{ marginRight: "30px" }}
        >
          返回赛程
        </Button>
        {buttonList.map((item, index) => (
          <Button onClick={handleCreatHole} type="primary" key={index}>
            {item.name}
          </Button>
        ))}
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
        >
          批量导入
        </Button>
        </div>
       
       

        {/* <Select
          style={{ width: 300 }}
          showSearch
          placeholder="球洞名称"
          optionFilterProp="children"
          onChange={() => {}}
          options={[
            { value: "jack", label: "Jack" },
            { value: "lucy", label: "Lucy" },
            { value: "Yiminghe", label: "yiminghe" },
            { value: "disabled", label: "Disabled", disabled: true },
          ]}
        /> */}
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
        {/* <div style={{marginBottom:'20px'}}>
          请先选择球场:
          <Select
            style={{ width: 300,marginLeft:'20px'}}
            onChange={handleCourtChange}
            options={courtList}
            value={courtId}
          />
        </div> */}

        <div>
         <span style={{ marginRight:'20px'}}>请选择要导入的文件:</span>
         <Upload {...props}  disabled={courseId?false:true}>
           <Button icon={<UploadOutlined />}>Click to Upload</Button>
         </Upload>
       </div>
      </Modal>

      <AddEditHole
        isHoleVisible={isHoleVisible}
        id={currentId}
        leagueId={leagueId}
        scheduleId={id}
        title={title}
        courtList={courtList}
        courseId={courseId}
        handleUpdateVisible={handleUpdateVisible}
      />
    </>
  );
};

export default Hole;
