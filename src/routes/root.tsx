import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

import UserManagementLogo from "../components/UserManagementLogo";
import { NavLink, Outlet, useLocation } from "react-router";

const drawerWidth = 300;

export default function Root() {
  const { pathname } = useLocation();

  return (
    <Box className="app-layout">
      <Drawer
        className="app-layout__drawer"
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar className="app-layout__brand">
          <UserManagementLogo />
        </Toolbar>

        <Divider className="app-layout__divider" />

        <List className="app-layout__nav">
          <ListItemButton
            className="app-layout__nav-item"
            component={NavLink}
            to="/overview"
            selected={pathname === "/" || pathname === "/overview"}
          >
            <ListItemText primary="Übersicht" />
          </ListItemButton>

          <ListItemButton
            className="app-layout__nav-item"
            component={NavLink}
            to="/create"
            selected={pathname === "/create"}
          >
            <ListItemText primary="Nutzer erstellen" />
          </ListItemButton>
        </List>
      </Drawer>

      <Box component="main" className="app-layout__main">
        <Outlet />
      </Box>
    </Box>
  );
}
