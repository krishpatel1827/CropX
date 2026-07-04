import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Container, Grid, Typography, Card, CardContent, Button, Divider } from '@mui/material';
import { FaLeaf, FaCloudSun, FaStore, FaUserShield, FaClipboardList, FaUserTie } from 'react-icons/fa';
import { MdAddCircle, MdOutlineHealthAndSafety, MdOutlineWbSunny } from 'react-icons/md';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);

    const getDashboardContent = () => {
        switch (user?.role) {
            case 'Farmer':
                return (
                    <>
                        <Typography variant="h5" sx={{ mb: 3, fontWeight: 650 }}>
                            Farmer Agricultural Operations
                        </Typography>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6} md={4}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <FaLeaf size={32} color="#4caf50" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                Farm Management
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Configure GPS coordinates, soil conditions, and farm area sizes.
                                        </Typography>
                                        <Button variant="outlined" color="primary" size="small" startIcon={<MdAddCircle />}>
                                            Manage Farms
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <MdOutlineHealthAndSafety size={32} color="#81c784" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                AI Disease Analysis
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Upload leaf pictures to diagnose crop diseases and read treatment measures.
                                        </Typography>
                                        <Button variant="contained" color="primary" size="small">
                                            Scan Crop Leaf
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <FaCloudSun size={32} color="#ffb74d" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                Weather Intelligence
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Get live weather reports, temperature fluctuations, and rain warnings.
                                        </Typography>
                                        <Button variant="outlined" color="secondary" size="small" startIcon={<MdOutlineWbSunny />}>
                                            View Forecast
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <FaStore size={32} color="#e57373" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                Farmer Marketplace
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            List your crops, manage orders received, and check pricing trends.
                                        </Typography>
                                        <Button variant="contained" color="secondary" size="small">
                                            Sell Products
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={4}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <FaClipboardList size={32} color="#64b5f6" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                Government Schemes
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Discover and get recommended schemes matching your farm attributes.
                                        </Typography>
                                        <Button variant="outlined" color="primary" size="small">
                                            Check Eligibility
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    </>
                );

            case 'Buyer':
                return (
                    <>
                        <Typography variant="h5" sx={{ mb: 3, fontWeight: 650 }}>
                            Buyer Marketplace Dashboard
                        </Typography>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <FaStore size={32} color="#4caf50" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                Browse Marketplace
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Search and request healthy organic farm crops, grains and vegetables.
                                        </Typography>
                                        <Button variant="contained" color="primary" size="small">
                                            Go to Marketplace
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <FaClipboardList size={32} color="#ffb74d" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                My Orders
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Track your purchases, verify payment status, and review receipt updates.
                                        </Typography>
                                        <Button variant="outlined" color="secondary" size="small">
                                            Track Orders
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    </>
                );

            case 'Expert':
                return (
                    <>
                        <Typography variant="h5" sx={{ mb: 3, fontWeight: 650 }}>
                            Agriculture Expert Dashboard
                        </Typography>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <MdOutlineHealthAndSafety size={32} color="#4caf50" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                Disease Cases List
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Review images flagged for disease and verify treatment guidelines.
                                        </Typography>
                                        <Button variant="contained" color="primary" size="small">
                                            Check Cases
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <FaUserTie size={32} color="#ffb74d" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                Consultation Board
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Interact with registered farmers to guide them on crop selections.
                                        </Typography>
                                        <Button variant="outlined" color="secondary" size="small">
                                            Start Consultant
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    </>
                );

            case 'Admin':
                return (
                    <>
                        <Typography variant="h5" sx={{ mb: 3, fontWeight: 650 }}>
                            System Admin Console
                        </Typography>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={4}>
                                <Card className="farm-card">
                                    <CardContent>
                                        <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                                            <FaUserShield size={32} color="#4caf50" />
                                            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                                                User Accounts
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Audit all registered roles (Farmers, Buyers, Experts) and permissions.
                                        </Typography>
                                        <Button variant="contained" color="primary" size="small">
                                            Manage Users
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    </>
                );

            default:
                return <Typography>Loading profile details...</Typography>;
        }
    };

    return (
        <Box sx={{ py: 6, minHeight: 'calc(100vh - 64px)' }}>
            <Container maxWidth="lg" className="fade-in">
                {/* Header Summary */}
                <Box sx={{ mb: 5 }}>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                        Welcome, {user?.full_name}!
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        You are logged in as a <strong>{user?.role}</strong>. Here are today's activities.
                    </Typography>
                </Box>
                <Divider sx={{ mb: 4, borderColor: 'rgba(255,255,255,0.06)' }} />

                {getDashboardContent()}
            </Container>
        </Box>
    );
};

export default Dashboard;
