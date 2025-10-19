import React, { useEffect, useState } from "react";
import { Layout, Button, Drawer } from "antd";
import "./index.css";
import { Outlet } from "react-router-dom";
import logo from "../assest/DigitalElites.png";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import AppNavbar from "../component/common/navbar/index"
import SideBarApp from "../component/common/sidebar/index"
const { Header, Sider, Content } = Layout;

const AppLayOut = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
  }, []);
  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };
  const openDrawer = () => setDrawerVisible(true);
  const closeDrawer = () => setDrawerVisible(false);
  return (
    <Layout className="main-app-layout">
      {!isMobile && (
        <Sider
          className="side-bar-main-layout-container"
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={collapsed ? 80 : 240}
        >
          <div className="demo-logo-vertical">
            <img src={logo} alt="logo" className="log-img" />
          </div>
          <SideBarApp collapsed={collapsed} />
        </Sider>
      )}
      <Layout>
        <Header className="header-layout-main-container">
        {!isMobile && ( <Button
            icon={
              collapsed ? (
                <IoIosArrowDroprightCircle />
              ) : (
                <IoIosArrowDropleftCircle />
              )
            }
            onClick={toggleCollapsed}
            className="side-bar-btn"
          />
        )}
          <AppNavbar isMobile={isMobile} openDrawer={openDrawer} />
        </Header>
        <Content className="contant-layout-main-container">
          <Outlet />
        </Content>
        <Drawer
          title={
            <div className="drawer-header">
              <img src={logo} alt="logo" className="drawer-logo" />
            </div>
          }
          placement="left"
          closable={false}
          onClose={closeDrawer}
          open={drawerVisible}
          width={220}
          className="mobile-drawer"
        >
          <SideBarApp collapsed={false} />
        </Drawer>
      </Layout>
    </Layout>
  );
};

export default AppLayOut;
