import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser, clearError, resetRegistrationSuccess } from '../store/authSlice';
import {
    Box, Container, Card, CardContent, Typography, TextField,
    Button, CircularProgress, Alert, MenuItem, Grid, Stepper, Step, StepLabel
} from '@mui/material';
import { FaLeaf } from 'react-icons/fa';

const Register = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, registrationSuccess, isAuthenticated } = useSelector((state) => state.auth);

    // Form State
    const [formData, setFormData] = useState({
        email: '',
        full_name: '',
        phone: '',
        password: '',
        role: 'Farmer',
        language: 'English',
        // Farmer-specific
        state: '',
        district: '',
        village: '',
        address: '',
        land_area: '',
        soil_type: '',
    });

    const [activeStep, setActiveStep] = useState(0);

    const roles = [
        { value: 'Farmer', label: 'Farmer' },
        { value: 'Buyer', label: 'Buyer (Marketplace Customer)' },
        { value: 'Expert', label: 'Agricultural Expert' },
        { value: 'Admin', label: 'Admin (System Controller)' },
    ];

    const languages = [
        { value: 'English', label: 'English' },
        { value: 'Hindi', label: 'Hindi' },
        { value: 'Gujarati', label: 'Gujarati' },
    ];

    useEffect(() => {
        dispatch(clearError());
        dispatch(resetRegistrationSuccess());
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate, dispatch]);

    useEffect(() => {
        if (registrationSuccess) {
            // Clear registration and redirect to login after 3 seconds
            setTimeout(() => {
                dispatch(resetRegistrationSuccess());
                navigate('/login');
            }, 2500);
        }
    }, [registrationSuccess, navigate, dispatch]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = () => {
        setActiveStep((prev) => prev + 1);
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Package data
        const submitData = { ...formData };
        if (submitData.role !== 'Farmer') {
            // Remove farmer properties if not a farmer
            delete submitData.state;
            delete submitData.district;
            delete submitData.village;
            delete submitData.address;
            delete submitData.land_area;
            delete submitData.soil_type;
        } else {
            // Parse land area to float
            submitData.land_area = parseFloat(submitData.land_area) || 0.00;
        }

        dispatch(registerUser(submitData));
    };

    return (
        <Box className="gradient-bg" sx={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', py: 6 }}>
            <Container maxWidth="md" className="fade-in">
                <Typography align="center" sx={{ mb: 3 }}>
                    <FaLeaf size={48} style={{ color: '#4caf50' }} />
                </Typography>
                <Card className="glass-panel" sx={{ boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
                    <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                        <Typography variant="h5" align="center" gutterBottom sx={{ fontWeight: 700 }}>
                            Create your CropX Account
                        </Typography>
                        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 4 }}>
                            Register for complete crop disease analysis, weather alerts, and crop marketplace.
                        </Typography>

                        {registrationSuccess && (
                            <Alert severity="success" sx={{ mb: 3 }}>
                                Registration successful! Redirecting to login page...
                            </Alert>
                        )}

                        {error && (
                            <Alert severity="error" sx={{ mb: 3 }} onClose={() => dispatch(clearError())}>
                                {typeof error === 'object'
                                    ? Object.entries(error).map(([k, v]) => `${k}: ${v}`).join(', ')
                                    : error}
                            </Alert>
                        )}

                        {formData.role === 'Farmer' && (
                            <Stepper activeStep={activeStep} sx={{ mb: 4 }} alternativeLabel>
                                <Step><StepLabel>Account Info</StepLabel></Step>
                                <Step><StepLabel>Farmer Details</StepLabel></Step>
                            </Stepper>
                        )}

                        <form onSubmit={handleSubmit}>
                            {formData.role !== 'Farmer' || activeStep === 0 ? (
                                // Step 1: Account Details (for all roles)
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth required name="full_name" label="Full Name"
                                            value={formData.full_name} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth required name="email" label="Email Address" type="email"
                                            value={formData.email} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth required name="password" label="Password" type="password"
                                            value={formData.password} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth name="phone" label="Phone Number"
                                            value={formData.phone} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            select fullWidth name="role" label="Account Type / Role"
                                            value={formData.role} onChange={handleChange}
                                        >
                                            {roles.map((option) => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            select fullWidth name="language" label="Preferred Language"
                                            value={formData.language} onChange={handleChange}
                                        >
                                            {languages.map((option) => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>

                                    <Grid item xs={12} sx={{ mt: 2 }}>
                                        {formData.role === 'Farmer' ? (
                                            <Button fullWidth variant="contained" className="btn-gradient" onClick={handleNext}>
                                                Next: Farmer Details
                                            </Button>
                                        ) : (
                                            <Button fullWidth type="submit" variant="contained" className="btn-gradient" disabled={loading}>
                                                {loading ? <CircularProgress size={24} color="inherit" /> : 'Register'}
                                            </Button>
                                        )}
                                    </Grid>
                                </Grid>
                            ) : (
                                // Step 2: Farmer Profile Details (Only when Role = Farmer and step = 1)
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth required name="state" label="State" placeholder="e.g. Gujarat"
                                            value={formData.state} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth required name="district" label="District" placeholder="e.g. Ahmedabad"
                                            value={formData.district} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth required name="village" label="Village"
                                            value={formData.village} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth required name="soil_type" label="Soil Type" placeholder="e.g. Black Soil"
                                            value={formData.soil_type} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth required name="land_area" label="Land Area (in Acres)" type="number" inputProps={{ step: "0.01" }}
                                            value={formData.land_area} onChange={handleChange}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth required name="address" label="Full Address" multiline rows={2}
                                            value={formData.address} onChange={handleChange}
                                        />
                                    </Grid>

                                    <Grid item xs={6} sx={{ mt: 2 }}>
                                        <Button fullWidth variant="outlined" onClick={handleBack}>
                                            Back
                                        </Button>
                                    </Grid>
                                    <Grid item xs={6} sx={{ mt: 2 }}>
                                        <Button fullWidth type="submit" variant="contained" className="btn-gradient" disabled={loading}>
                                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Register'}
                                        </Button>
                                    </Grid>
                                </Grid>
                            )}
                        </form>

                        <Box display="flex" justifyContent="center" sx={{ mt: 3 }}>
                            <Typography variant="body2" color="text.secondary">
                                Already have an account?{' '}
                                <Link to="/login" style={{ color: '#4caf50', textDecoration: 'none', fontWeight: 650 }}>
                                    Login here
                                </Link>
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
};

export default Register;
