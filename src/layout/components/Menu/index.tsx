import Logo from "./components/logo";
import { Spin, Menu, MenuProps } from "antd";
import { useEffect, useState } from "react";
import * as Icons from '@ant-design/icons'; 
import * as React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from '@/hooks/useStore'
import { setMenuListData } from '@/store/menu'
import { handleRouter } from "@/utils/utils";
import { setAuthRouter } from "@/store/user";
const LayoutMenu = () => {
  //定义menu类型
  type MenuItem = Required<MenuProps>["items"][number];

  // 菜单数据
  const [menuList, setMenuList] = useState<MenuItem[]>([]);
  // loading
  const [loading, setLoading] = useState(false);
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const dispatch = useAppDispatch()

  //获取菜单数据
  const getMenuData = () => {
    
    setLoading(true);
    try {
      const data = [
        // {
        //   path: "/sys",
        //   icon: "SettingOutLined",
        //   label: "菜单管理",
        //   children: [
        //     {
        //       path: "/sys/home",
        //       label: "用户管理",
        //     },
        //     {
        //       path: "/sys/role",
        //       label: "角色管理",
        //     },
        //   ],
        // },
        {
          path: "/match",
          label: "赛事管理",
        },
        {
          path: "/court",
          label: "球场管理",
          // children: [
          //   {
          //     path: "/court/court",
          //     label: "球场管理",
          //   },
          //   {
          //     path: "/court/hole",
          //     label: "球洞管理",
          //   },
          // ],
        },
        {
          path: "/personnel",
          label: "球员管理",
        },
        {
          path: "/group",
          label: "分组管理",
        },
        {
          path: "/schedule",
          label: "赛程管理",
        },
        {
          path: "/user",
          label: "用户管理",
        },
        {
          path: "/statisticalModification",
          label: "赛程击打杆数修改",
        },
        {
          path: "/seasonModification",
          label: "赛程赛季统计数据修改",
        },
        {
          path: "/statistics",
          label: "大屏展示",
        },
        {
          path: "/rankingsStatistics",
          label: "排行榜",
        },
        {
          path: "/verification",
          label: "核对校验",
        },
        {
          path: "/auditManage",
          label: "审核管理",
        },
      ];
      setMenuList(deepLooFloat(data));
      setLoading(false);
      dispatch(setMenuListData(data))
         // 把路由菜单处理成一维数组，存储到 redux 中，做菜单权限判断
         const dynamicRouter = handleRouter(data)
         dispatch(setAuthRouter(dynamicRouter))
    } catch (err) {
      setLoading(false);
    }
  };
  useEffect(() => {
    getMenuData();
  }, []);

  // 动态渲染icon
  // const customIcons: { [key: string]: any } = Icons;
  // const renderIcon = (icon: string) => {
  //   if (!icon) return null;
  //   return React.createElement(customIcons[icon]);
  // };





  const deepLooFloat = (
    menulist: Menu.MenuOptions[],
    newArr: MenuItem[] = []
  ) => {
    menulist.forEach((item: Menu.MenuOptions) => {
      if (!item.children?.length) {
        return newArr.push(
          getItem(item.label, item.path)
        );
      }
      newArr.push(
        getItem(
          item.label,
          item.path,
          deepLooFloat(item.children)
        )
      );
    });
    return newArr;
  };
  const getItem = (
    label?: React.ReactNode,
    key?: string | undefined,
    // icon?: React.ReactNode,
    children?: MenuItem[],
    type?: "group"
  ): MenuItem => {
    return {
      label,
      key,
      // icon,
      children,
      type,
    } as MenuItem;
  };

  // 设置菜单展开状态和选中状态
  const onOpenChange = (openKeys: string[]) => {
    if (openKeys.length === 0 || openKeys.length === 1)
      return setOpenKeys(openKeys);
    const lastOpenKey = openKeys[openKeys.length - 1];
    if (lastOpenKey.includes(openKeys[0])) {
      setOpenKeys(openKeys);
    } else {
      setOpenKeys([lastOpenKey]);
    }
  };

  const { pathname } = useLocation();
  useEffect(() => {
    setSelectedKeys([pathname]);
    setOpenKeys(getOpenKeys(pathname));
  }, [pathname]);

  const getOpenKeys = (path: string) => {
    let newStr: string = "";
    const newArr: Array[] = [];
    const arr:Array = path.split("/").map((i) => "/" + i);
    for (let i = 1; i < arr.length; i++) {
      newStr += arr[i];
      newArr.push(newStr);
    }
    return newArr;
  };


  // 点击菜单
  const navigate=useNavigate()
  const clickMenu:MenuProps['onClick']=({key}:{key:string})=>{
    navigate(key)
  }

  return (
    <div className="layout-menu">
      <Logo />
      <Spin spinning={loading} tip="Loading...">
        <Menu
         theme="light"
          mode="inline"
          items={menuList}
          openKeys={openKeys}
          selectedKeys={selectedKeys}
          onOpenChange={onOpenChange}
          onClick={clickMenu}
        />
      </Spin>
    </div>
  );
};

export default LayoutMenu;
