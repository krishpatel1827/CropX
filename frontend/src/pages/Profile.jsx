import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile, fetchProfile, clearError } from '../store/authSlice';
import {
    Box, Container, Card, CardContent, Typography, TextField,
    Button, CircularProgress, Alert, Grid, Divider, MenuItem
} from '@mui/material';

const Profile = () => {
    const dispatch = useDispatch();
    const { user, loading, error } = useSelector((state) => state.auth);
    const [success, setSuccess] = useState(false);

    // Form State
    const [userData, setUserData] = useState({
        email: '',
        full_name: '',
        phone: '',
        language: '',
        // Farmer-specific
        state: '',
        district: '',
        village: '',
        address: '',
        land_area: '',
        soil_type: '',
    });

    const languages = [
        { value: 'English', label: 'English' },
        { value: 'Hindi', label: 'Hindi' },
        { value: 'Gujarati', label: 'Gujarati' },
    ];

    // Fetch latest profile state from backend
    useEffect(() => {
        dispatch(fetchProfile());
        dispatch(clearError());
    }, [dispatch]);

    // Load user data into form
    useEffect(() => {
        if (user) {
            setUserData({
                email: user.email || '',
                full_name: user.full_name || '',
                phone: user.phone || '',
                language: user.language || 'English',
                state: user.farmer_profile?.state || '',
                district: user.farmer_profile?.district || '',
                village: user.farmer_profile?.village || '',
                address: user.farmer_profile?.address || '',
                land_area: user.farmer_profile?.land_area || '',
                soil_type: user.farmer_profile?.soil_type || '',
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess(false);
        dispatch(clearError());

        // Package data to send
        const payload = {
            email: userData.email,
            full_name: userData.full_name,
            phone: userData.phone,
            language: userData.language,
        };

        if (user?.role === 'Farmer') {
            payload.farmer_profile = {
                state: userData.state,
                district: userData.district,
                village: userData.village,
                address: userData.address,
                land_area: parseFloat(userData.land_area) || 0.00,
                soil_type: userData.soil_type,
                preferred_language: userData.language
            };
        }

        const result = await dispatch(updateProfile(payload));
        if (updateProfile.fulfilled.match(result)) {
            setSuccess(true);
            window.scrollTo(0, 0);
        }
    };

    return (
        <Box sx={{ py: 6, minHeight: 'calc(100vh - 64px)' }}>
            <Container maxWidth="md" className="fade-in">
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
                    My Account Settings
                </Typography>

                {success && (
                    <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess(false)}>
                        Profile updated successfully!
                    </Alert>
                )}

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }} onClose={() => dispatch(clearError())}>
                        {typeof error === 'object'
                            ? Object.entries(error).map(([k, v]) => `${k}: ${v}`).join(', ')
                            : error}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={4}>
                        {/* General Account Card */}
                        <Grid item xs={12}>
                            <Card className="glass-panel">
                                <CardContent sx={{ p: 4 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 650, mb: 3 }}>
                                        General Information (Role: {user?.role})
                                    </Typography>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                fullWidth required name="full_name" label="Full Name"
                                                value={userData.full_name} onChange={handleChange}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                fullWidth required name="email" label="Email Address" type="email"
                                                value={userData.email} onChange={handleChange}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                fullWidth name="phone" label="Phone Number"
                                                value={userData.phone} onChange={handleChange}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                select fullWidth name="language" label="Preferred Language"
                                                value={userData.language} onChange={handleChange}
                                            >
                                                {languages.map((option) => (
                                                    <MenuItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </MenuItem>
                                                ))}
                                            </TextField>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Farmer Profile Card (Only if Farmer) */}
                        {user?.role === 'Farmer' && (
                            <Grid item xs={12}>
                                <Card className="glass-panel">
                                    <CardContent sx={{ p: 4 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 650, mb: 3 }}>
                                            Agricultural Farmer Profile
                                        </Typography>
                                        <Grid container spacing={2}>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth required name="state" label="State"
                                                    value={userData.state} onChange={handleChange}
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth required name="district" label="District"
                                                    value={userData.district} onChange={handleChange}
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth required name="village" label="Village"
                                                    value={userData.village} onChange={handleChange}
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth required name="soil_type" label="Soil Type"
                                                    value={userData.soil_type} onChange={handleChange}
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth required name="land_area" label="Land Area (in Acres)" type="number" inputProps={{ step: "0.01" }}
                                                    value={userData.land_area} onChange={handleChange}
                                                />
                                            </Grid>
                                            <Grid item xs={12}>
                                                <TextField
                                                    fullWidth required name="address" label="Full Address" multiline rows={2}
                                                    value={userData.address} onChange={handleChange}
                                                />
                                            </Grid>
                                        </Grid>
                                    </CardContent>
                                </Card>
                            </Grid>
                        )}

                        <Grid item xs={12}>
                            <Box display="flex" justifyContent="flex-end">
                                <Button
                                    type="submit"
                                    variant="contained"
                                    className="btn-gradient"
                                    disabled={loading}
                                    sx={{ px: 4, height: '48px' }}
                                >
                                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Save Changes'}
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </form>
            </Container>
        </Box>
    );
};

export default Profile;
