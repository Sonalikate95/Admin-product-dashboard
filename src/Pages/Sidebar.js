import React from "react";
import "./styles/Sidebar.css";
import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InventoryIcon from "@mui/icons-material/Inventory";
import GroupIcon from "@mui/icons-material/Group";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import Dashboard from "./Dashboard";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import EventIcon from "@mui/icons-material/Event";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import AddBoxIcon from "@mui/icons-material/AddBox";
import CategoryIcon from "@mui/icons-material/Category";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import ShareIcon from "@mui/icons-material/Share";
import TuneIcon from "@mui/icons-material/Tune";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ReplayIcon from "@mui/icons-material/Replay";

const Sidebar = ({ isOpen }) => {
  const [openMenu, setMenuOpen] = React.useState();
  const navigate = useNavigate();

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <List>
        {[
          { title: "Dashboard", route: "/dashboard", icon: <DashboardIcon /> },
          { title: "Doctors", route: "/doctor", icon: <MedicalServicesIcon /> },
          { title: "Patients", route: "/Patients", icon: <GroupIcon /> },
          {
            title: "Appoinments",
            route: "/Appoinments",
            icon: <EventIcon />,
          },
          {
            title: "Product",
            route: "/products/product-details",
            icon: <InventoryIcon />,
            isCollapsable: true,
            children: [
              {
                title: "ProductList",
                route: "/products/product-list",
                icon: <FormatListBulletedIcon />,
              },
              {
                title: "AddProduct",
                route: "/Products/add-Product",
                icon: <AddBoxIcon />,
              },
            ],
          },
          {
            title: "Specialities",
            route: "/specialities",
            icon: <CategoryIcon />,
          },
          { title: "Coupons", route: "/coupons-page", icon: <LocalOfferIcon /> },
          {
            title: "Concerns",
            route: "/concerns-page",
            icon: <ReportProblemIcon />,
          },
          { title: "Referral", route: "/referral-page", icon: <ShareIcon /> },
          {
            title: "Customization",
            route: "/customization-page",
            icon: <TuneIcon />,
          },
          {
            title: "Wallet",
            route: "/wallet-page",
            icon: <AccountBalanceWalletIcon />,
          },
          { title: "Refund", route: "/refund-page", icon: <ReplayIcon /> },
        ].map((obj, index) => (
          <React.Fragment key={obj.title}>
            <ListItemButton
              onClick={() => {
                navigate(obj.route);
                if (obj.isCollapsable) {
                  setMenuOpen(!openMenu);
                }
              }}
            >
              <ListItemIcon>{obj.icon}</ListItemIcon>
              <ListItemText primary={obj.title} />
              {obj.isCollapsable && (
                <>{openMenu ? <ExpandLess /> : <ExpandMore />}</>
              )}
            </ListItemButton>
            {obj.isCollapsable && (
              <Collapse in={openMenu} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {obj.children.map((child) => {
                    return (
                      <ListItemButton
                        sx={{ pl: 4 }}
                        onClick={() => {
                          navigate(child.route);
                        }}
                      >
                        <ListItemIcon>{child.icon}</ListItemIcon>
                        <ListItemText primary={child.title} />
                      </ListItemButton>
                    );
                  })}
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>
    </aside>
  );
};

export default Sidebar;
