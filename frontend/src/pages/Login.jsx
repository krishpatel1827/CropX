import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser, clearError } from '../store/authSlice';
import {
    Box, Container, Card, CardContent, Typography, TextField,
    Button, CircularProgress, Alert, InputAdornment, IconButton
} from '@mui/material';
import { MdEmail, MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { FaLeaf } from 'react-icons/fa';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(clearError());
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate, dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) return;
        dispatch(loginUser({ email, password }));
    };

    return (
        <Box className="gradient-bg" sx={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', py: 6 }}>
            <Container maxWidth="xs" className="fade-in">
                <Typography align="center" sx={{ mb: 4 }}>
                    <FaLeaf size={48} style={{ color: '#4caf50' }} />
                </Typography>
                <Card className="glass-panel" sx={{ boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h5" align="center" gutterBottom sx={{ fontWeight: 700 }}>
                            Welcome back
                        </Typography>
                        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
                            Login to manage your farms, crops and trade
                        </Typography>

                        {error && (
                            <Alert severity="error" sx={{ mb: 2 }} onClose={() => dispatch(clearError())}>
                                {typeof error === 'string' ? error : JSON.stringify(error)}
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit}>
                            <TextField
                                fullWidth
                                label="Email Address"
                                variant="outlined"
                                margin="normal"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <MdEmail color="#94a3b8" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <TextField
                                fullWidth
                                label="Password"
                                variant="outlined"
                                margin="normal"
                                required
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <MdLock color="#94a3b8" />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                                {showPassword ? <MdVisibilityOff color="#94a3b8" /> : <MdVisibility color="#94a3b8" />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <Button
                                fullWidth
                                type="submit"
                                variant="contained"
                                className="btn-gradient"
                                disabled={loading}
                                sx={{ mt: 3, mb: 2, height: '48px', fontSize: '1rem' }}
                            >
                                {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
                            </Button>
                        </form>

                        <Box display="flex" justifyContent="center" sx={{ mt: 2 }}>
                            <Typography variant="body2" color="text.secondary">
                                Don't have an account?{' '}
                                <Link to="/register" style={{ color: '#4caf50', textDecoration: 'none', fontWeight: 650 }}>
                                    Register here
                                </Link>
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
};

export default Login;
