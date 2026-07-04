# CropX - Features & Database Schema

## Project Vision

CropX is an AI-powered digital agriculture platform that helps farmers
manage their entire farming lifecycle---from farm creation and crop
planning to disease detection, marketplace selling, weather insights,
and government scheme recommendations.

------------------------------------------------------------------------

# Features

## 1. Authentication

### Features

-   User Registration
-   Login (JWT)
-   Role-based access (Farmer, Buyer, Expert, Admin)
-   Profile Management
-   Password Reset (Future)

### Tables Used

-   User
-   FarmerProfile

------------------------------------------------------------------------

## 2. Farmer Profile

Stores agricultural information for farmer accounts.

### Features

-   Personal Information
-   Address
-   Preferred Language
-   Land Details
-   Soil Type

### Tables Used

-   FarmerProfile

------------------------------------------------------------------------

## 3. Farm Management

A farmer can manage multiple farms.

### Features

-   Add/Edit/Delete Farm
-   GPS Coordinates
-   Irrigation Type
-   Farm Area
-   Soil Type

### Tables Used

-   Farm

------------------------------------------------------------------------

## 4. Crop Management

### Features

-   Add Crop
-   Planting Date
-   Expected Harvest
-   Crop Status
-   Farm-wise Crop History

### Tables Used

-   Crop

------------------------------------------------------------------------

## 5. AI Disease Detection

### Features

-   Upload Leaf Image
-   AI Prediction
-   Confidence Score
-   Treatment Suggestion
-   Prediction History
-   Disease Timeline

### Tables Used

-   Disease
-   DiseaseDetection

------------------------------------------------------------------------

## 6. Marketplace

### Features

-   List Product
-   Product Images
-   Search Products
-   Buy Products
-   Order Tracking
-   Product Status

### Tables Used

-   Product
-   Order

------------------------------------------------------------------------

## 7. Weather Intelligence

### Features

-   Current Weather
-   Forecast
-   Rain Alerts
-   Farming Recommendations
-   Weather Cache

### Tables Used

-   WeatherCache

------------------------------------------------------------------------

## 8. Government Scheme Recommendation

### Features

-   Eligible Scheme Recommendation
-   Scheme Details
-   Recommendation History

### Tables Used

-   Scheme
-   UserScheme

------------------------------------------------------------------------

## 9. Notifications

### Features

-   Disease Alerts
-   Weather Alerts
-   Marketplace Updates
-   Payment Updates
-   Government Scheme Alerts

### Tables Used

-   Notification

------------------------------------------------------------------------

## 10. Analytics (Future)

### Features

-   Crop Health Analytics
-   Revenue Dashboard
-   Disease Statistics
-   Marketplace Analytics

------------------------------------------------------------------------

# Database Schema

## User

  Column          Type
  --------------- -----------
  id              UUID
  full_name       VARCHAR
  phone           VARCHAR
  email           VARCHAR
  password_hash   VARCHAR
  role            ENUM
  language        VARCHAR
  created_at      TIMESTAMP
  updated_at      TIMESTAMP

------------------------------------------------------------------------

## FarmerProfile

  Column               Type
  -------------------- ----------
  id                   UUID
  user_id              FK(User)
  state                VARCHAR
  district             VARCHAR
  village              VARCHAR
  address              TEXT
  land_area            DECIMAL
  soil_type            VARCHAR
  preferred_language   VARCHAR

------------------------------------------------------------------------

## Farm

  Column            Type
  ----------------- -------------------
  id                UUID
  farmer_id         FK(FarmerProfile)
  farm_name         VARCHAR
  latitude          DECIMAL
  longitude         DECIMAL
  total_area        DECIMAL
  soil_type         VARCHAR
  irrigation_type   VARCHAR

------------------------------------------------------------------------

## Crop

  Column             Type
  ------------------ ----------
  id                 UUID
  farm_id            FK(Farm)
  crop_name          VARCHAR
  season             VARCHAR
  planting_date      DATE
  expected_harvest   DATE
  status             VARCHAR

------------------------------------------------------------------------

## Disease

  Column       Type
  ------------ ---------
  id           UUID
  name         VARCHAR
  crop_type    VARCHAR
  symptoms     TEXT
  treatment    TEXT
  prevention   TEXT

------------------------------------------------------------------------

## DiseaseDetection

  Column           Type
  ---------------- -------------
  id               UUID
  crop_id          FK(Crop)
  disease_id       FK(Disease)
  uploaded_image   VARCHAR
  confidence       DECIMAL
  model_version    VARCHAR
  predicted_at     TIMESTAMP

------------------------------------------------------------------------

## Product

  Column      Type
  ----------- -------------------
  id          UUID
  farmer_id   FK(FarmerProfile)
  crop_id     FK(Crop)
  name        VARCHAR
  quantity    DECIMAL
  unit        VARCHAR
  price       DECIMAL
  image       VARCHAR
  status      VARCHAR

------------------------------------------------------------------------

## Order

  Column           Type
  ---------------- -------------
  id               UUID
  buyer_id         FK(User)
  product_id       FK(Product)
  quantity         DECIMAL
  amount           DECIMAL
  payment_status   VARCHAR
  order_status     VARCHAR

------------------------------------------------------------------------

## WeatherCache

  Column          Type
  --------------- ---------
  id              UUID
  district        VARCHAR
  temperature     DECIMAL
  humidity        DECIMAL
  rainfall        DECIMAL
  wind_speed      DECIMAL
  forecast_date   DATE

------------------------------------------------------------------------

## Scheme

  Column        Type
  ------------- ---------
  id            UUID
  name          VARCHAR
  description   TEXT
  eligibility   TEXT
  benefits      TEXT
  state         VARCHAR

------------------------------------------------------------------------

## UserScheme

  Column           Type
  ---------------- ------------
  id               UUID
  user_id          FK(User)
  scheme_id        FK(Scheme)
  status           VARCHAR
  recommended_at   TIMESTAMP

------------------------------------------------------------------------

## Notification

  Column       Type
  ------------ -----------
  id           UUID
  user_id      FK(User)
  title        VARCHAR
  message      TEXT
  type         VARCHAR
  is_read      BOOLEAN
  created_at   TIMESTAMP

------------------------------------------------------------------------

# Entity Relationship Summary

``` text
User
 ├── FarmerProfile
 │      ├── Farm
 │      │     ├── Crop
 │      │     │     └── DiseaseDetection ───► Disease
 │      │
 │      └── Product ───► Order
 │
 ├── Notification
 └── UserScheme ───► Scheme
```
