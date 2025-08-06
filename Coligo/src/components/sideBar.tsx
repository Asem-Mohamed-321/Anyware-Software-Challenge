import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import type { Theme, CSSObject } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';


const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  position: 'relative',
  padding: theme.spacing(0, 1),
  height: theme.mixins.toolbar.minHeight,
  ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  ...(open
    ? {
        ...openedMixin(theme),
        '& .MuiDrawer-paper': {
          ...openedMixin(theme),
          background: 'linear-gradient(to bottom, #135379, #4f8a93)',
          color: '#fff',
        },
      }
    : {
        ...closedMixin(theme),
        '& .MuiDrawer-paper': {
          ...closedMixin(theme),
          background: 'linear-gradient(to bottom, #135379, #4f8a93)',
          color: '#fff',
        },
      }),
}));


interface DrawerItem {
  text: string;
  icon: React.ReactElement;
  onClick?: () => void;
}

interface MiniDrawerProps {
  title: string;
  items: DrawerItem[];
}

export default function MiniDrawer({ title, items }: MiniDrawerProps) {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));


  React.useEffect(() => {
    if (isSmallScreen) {
      setOpen(false);
    }
  }, [isSmallScreen]);

  const toggleDrawer = () => {
    if (!isSmallScreen) {
      setOpen(!open);
    }
  };


  

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <Typography
            variant="h6"
            noWrap
            sx={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              fontWeight: 'bold',
              opacity: open ? 1 : 0,
              transition: 'opacity 0.3s',
            }}
          >
            {title}
          </Typography>
          {!isSmallScreen && (
            <IconButton onClick={toggleDrawer} sx={{ color: '#fff' }}>
                {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
            </IconButton>
            )}

        </DrawerHeader>

        <Divider />

        <List>
          {items.map(({ text, icon, onClick }) => (
            <ListItem key={text} disablePadding sx={{ display: 'block' }}>
                <ListItemButton
                    onClick={onClick}
                    sx={{
                    minHeight: 48,
                    px: 2.5,
                    justifyContent: open ? 'initial' : 'center',
                    '&:hover': {
                        bgcolor: '#fff',
                        '& .MuiListItemIcon-root, & .MuiTypography-root': {
                        color: '#4CAF50',
                        transition: 'all 0.3s ease-in-out'

                        },
                    },
                    }}
                >
                <ListItemIcon
                sx={{
                    minWidth: 0,
                    justifyContent: 'center',
                    color: '#fff',
                    mr: open ? 3 : 'auto',
                }}
                >
                {icon}
                </ListItemIcon>
                <ListItemText
                primary={text}
                sx={{
                    opacity: open ? 1 : 0,
                    '& .MuiTypography-root': { color: '#fff' },
                }}
                />
            </ListItemButton>
        </ListItem>

          ))}
        </List>
      </Drawer>
    </Box>
  );
}
