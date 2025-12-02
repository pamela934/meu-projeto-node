Hospitais Próximos - Web Mobile App Development Plan
Files to Create:
src/pages/HomePage.tsx - Homepage with app name, safety warning, and “Começar” button
src/pages/ServiceSelection.tsx - Service type selection with 4 categories
src/pages/LocationInput.tsx - Location input with GPS and manual entry
src/pages/MapPage.tsx - Interactive map with hospital markers
src/pages/HospitalDetails.tsx - Hospital details with contact info and route planning
src/components/SafetyWarning.tsx - Reusable safety warning component
src/data/hospitals.ts - Sample hospital data (will be replaced with user’s data)
src/App.tsx - Updated routing for all pages
Key Features:
Mobile-responsive design
GPS location detection
Category-based filtering (Geral, Especializado, SPA, Outro)
Interactive map with colored markers
Hospital details with route planning
Safety warnings throughout
Favorites and history functionality
Data Structure:
Hospitals: name, latitude, longitude, type, address, phone, hours, website
Categories: Geral (blue), Especializado (red), SPA (purple), Outro (green)