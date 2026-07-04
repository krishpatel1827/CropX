import React from 'react';
import { AppBar, Box, Toolbar, Typography, Button, IconButton, Menu, MenuItem, Avatar } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { FaLeaf, FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        handleClose();
        dispatch(logout());


        navigate('/login');
    };

    const handleProfile = () => {
        handleClose();
        navigate('/profile');
    };

    const handleDashboard = () => {
        handleClose();
        navigate('/dashboard');
    };

    return (
        <AppBar position="sticky" sx={{ background: 'rgba(30, 38, 64, 0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <Toolbar sx={{ justifyContent: 'space-between' }}>
                <Box display="flex" alignItems="center" component={Link} to={isAuthenticated ? "/dashboard" : "/login"} sx={{ textDecoration: 'none', color: 'inherit' }}>
                    <IconButton edge="start" color="primary" sx={{ mr: 1 }}>
                        <FaLeaf />
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ fontWeight: 700, letterSpacing: '0.5px', background: 'linear-gradient(45deg, #4caf50, #80e27e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        CropX
                    </Typography>
                </Box>

                <Box display="flex" alignItems="center">
                    {isAuthenticated ? (
                        <>
                            <Button color="inherit" component={Link} to="/dashboard" sx={{ mr: 2, fontWeight: 550 }}>
                                Dashboard
                            </Button>
                            <Typography variant="body2" sx={{ mr: 2, display: { xs: 'none', sm: 'block' }, color: 'text.secondary' }}>
                                Hi, <strong>{user?.full_name}</strong> ({user?.role})
                            </Typography>
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleMenu}
                                color="inherit"
                            >
                                <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, fontSize: '0.9rem', fontWeight: 'bold' }}>
                                    {user?.full_name?.charAt(0).toUpperCase()}
                                </Avatar>
                            </IconButton>
                            <Menu
                                id="menu-appbar"
                                anchorEl={anchorEl}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                open={Boolean(anchorEl)}
                                onClose={handleClose}
                            >
                                <MenuItem onClick={handleDashboard}>Dashboard</MenuItem>
                                <MenuItem onClick={handleProfile}>My Profile</MenuItem>
                                <MenuItem onClick={handleLogout} sx={{ color: '#f44336' }}>Logout</MenuItem>
                            </Menu>
                        </>
                    ) : (
                        <>
                            <Button color="inherit" component={Link} to="/login" sx={{ mr: 1, fontWeight: 550 }}>
                                Login
                            </Button>
                            <Button variant="contained" color="primary" component={Link} to="/register" sx={{ fontWeight: 600 }}>
                                Register
                            </Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
