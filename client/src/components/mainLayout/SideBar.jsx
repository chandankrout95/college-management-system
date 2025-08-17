import React, { useEffect, useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
  Divider,
  Avatar,
  Collapse,
  ListSubheader,
} from '@mui/material';

import LogoutIcon from '@mui/icons-material/Logout';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

import axios from 'axios';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import sidebarIcons from '../../assets/icons/sidebarIcons';
import { clearAuthUser } from '../../redux/slice/authSlice';
import { useDispatch } from 'react-redux';

const drawerWidth = 240;

const SideBar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const [sidebarOptions, setSidebarOptions] = useState([]);
  const [openCategories, setOpenCategories] = useState({});

  useEffect(() => {
    getSidebarOptions();
  }, []);

  const getSidebarOptions = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/user/sidebar-options', {
        withCredentials: true,
      });

      if (res.data.success) {
        setSidebarOptions(res.data.data);
        // Initialize all categories as closed except null (Dashboard)
        const initialOpen = {};
        res.data.data.forEach(section => {
          if (section.category !== null) {
            initialOpen[section.category] = false;
          }
        });
        setOpenCategories(initialOpen);
      }
    } catch (error) {
      console.error('Error fetching sidebar options:', error);
    }
  };

  const handleCategoryClick = (category) => {
    setOpenCategories(prev => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const logoutHandler = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/auth/logout', {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(clearAuthUser());
        localStorage.removeItem("persist:root");
        toast.success(res.data.message);
        navigate('/auth-login', { replace: true });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Logout failed');
    }
  };

  // Navigation handler (optional: replace console.log with actual navigation)
  const handleNavigation = (text) => {
    console.log(`Navigate to ${text}`);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#1A1C22',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        },
      }}
    >
      {/* Top Section */}
      <Box>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', py: '14px' }}>
            <Avatar
              alt="College Logo"
              src="https://i.pravatar.cc/40?img=12"
              sx={{ width: 40, height: 40, mr: 2 }}
            />
            <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
              College Management
            </Typography>
          </Box>
        </Toolbar>

        <Divider />

        <Box sx={{ overflow: 'auto' }}>
          <List>
            {sidebarOptions?.map((section, index) => {
              // Handle Dashboard (category: null) as single item
              if (section.category === null) {
                return section?.items?.map((text) => (
                  <ListItem
                    key={text}
                    sx={{
                      '&:hover': { backgroundColor: '#2A2D34' },
                      cursor: 'pointer',
                    }}
                    onClick={() => handleNavigation(text)}
                  >
                    <ListItemIcon sx={{ color: 'white' }}>
                      {sidebarIcons[text] || <HelpOutlineIcon />}
                    </ListItemIcon>
                    <ListItemText primary={text} />
                  </ListItem>
                ));
              }

              // For other categories render collapsible list
              const isOpen = openCategories[section.category] || false;

              return (
                <Box key={section.category + index}>
                  <ListItem
                    onClick={() => handleCategoryClick(section.category)}
                    sx={{
                      '&:hover': { backgroundColor: '#2A2D34' },
                      cursor: 'pointer',
                    }}
                  >
                    <ListItemText
                      primary={section.category}
                      primaryTypographyProps={{ fontWeight: 'bold' }}
                    />
                    {isOpen ? <ExpandLess /> : <ExpandMore />}
                  </ListItem>

                  <Collapse in={isOpen} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {section?.items?.map((text) => (
                        <ListItem
                          button
                          key={text}
                          sx={{
                            pl: 4,
                            '&:hover': { backgroundColor: '#2A2D34' },
                            cursor: 'pointer',
                          }}
                          onClick={() => handleNavigation(text)}
                        >
                          <ListItemIcon sx={{ color: 'white' }}>
                            {sidebarIcons[text] || <HelpOutlineIcon />}
                          </ListItemIcon>
                          <ListItemText 
                            primaryTypographyProps={{
                                fontSize: '12px',
                                fontWeight: '500',
                                color: 'white',
                            }} primary={text} />
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </Box>
              );
            })}
          </List>
        </Box>
      </Box>

      {/* Bottom Logout */}
      <Box>
        <Divider />
        <List>
          <ListItem
            sx={{
              '&:hover': { backgroundColor: '#2A2D34' },
              cursor: 'pointer',
            }}
            onClick={logoutHandler}
          >
            <ListItemIcon sx={{ color: 'white' }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default SideBar;
