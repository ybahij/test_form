const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Mock vehicle data
let vehicles = [
  { id: 1, type: 'truck', plate: 'ABC-123', status: 'on_road', make: 'Ford', model: 'F-150', fuelCost: 1500, maintenanceCost: 300, fuelType: 'diesel', year: 2022, odometer: 45000 },
  { id: 2, type: 'truck', plate: 'DEF-456', status: 'in_maintenance', make: 'Chevrolet', model: 'Silverado', fuelCost: 800, maintenanceCost: 2100, fuelType: 'diesel', year: 2021, odometer: 62000 },
  { id: 3, type: 'car', plate: 'GHI-789', status: 'parked', make: 'Toyota', model: 'Camry', fuelCost: 200, maintenanceCost: 50, fuelType: 'petrol', year: 2023, odometer: 12000 },
  { id: 4, type: 'truck', plate: 'JKL-012', status: 'on_road', make: 'GMC', model: 'Sierra', fuelCost: 1800, maintenanceCost: 400, fuelType: 'diesel', year: 2022, odometer: 38000 },
  { id: 5, type: 'car', plate: 'MNO-345', status: 'on_road', make: 'Honda', model: 'Accord', fuelCost: 350, maintenanceCost: 100, fuelType: 'hybrid', year: 2023, odometer: 8500 },
  { id: 6, type: 'truck', plate: 'PQR-678', status: 'parked', make: 'Ram', model: '1500', fuelCost: 100, maintenanceCost: 0, fuelType: 'diesel', year: 2020, odometer: 75000 },
  { id: 7, type: 'car', plate: 'STU-901', status: 'in_maintenance', make: 'Ford', model: 'Fusion', fuelCost: 400, maintenanceCost: 850, fuelType: 'petrol', year: 2021, odometer: 54000 },
  { id: 8, type: 'truck', plate: 'VWX-234', status: 'on_road', make: 'Ford', model: 'F-250', fuelCost: 2100, maintenanceCost: 600, fuelType: 'diesel', year: 2022, odometer: 42000 }
];

// Mock trip data
let trips = [];

app.get('/api/vehicles', (req, res) => {
  res.json(vehicles);
});

app.post('/api/vehicles', (req, res) => {
  const newVehicle = req.body;
  // Generate a mock ID
  const maxId = vehicles.length > 0 ? Math.max(...vehicles.map(v => v.id)) : 0;
  newVehicle.id = maxId + 1;
  // Mock default costs if not provided
  newVehicle.fuelCost = newVehicle.fuelCost || 0;
  newVehicle.maintenanceCost = newVehicle.maintenanceCost || 0;
  
  vehicles.push(newVehicle);
  res.status(201).json(newVehicle);
});

app.put('/api/vehicles/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const updatedVehicle = req.body;
  const index = vehicles.findIndex(v => v.id === id);
  if (index !== -1) {
    vehicles[index] = { ...vehicles[index], ...updatedVehicle, id };
    res.json(vehicles[index]);
  } else {
    res.status(404).json({ message: 'Vehicle not found' });
  }
});

app.delete('/api/vehicles/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = vehicles.findIndex(v => v.id === id);
  if (index !== -1) {
    vehicles.splice(index, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'Vehicle not found' });
  }
});

// Trip endpoints
app.get('/api/trips', (req, res) => {
  res.json(trips);
});

app.post('/api/trips', (req, res) => {
  const newTrip = req.body;
  const maxId = trips.length > 0 ? Math.max(...trips.map(t => t.id)) : 0;
  newTrip.id = maxId + 1;
  trips.push(newTrip);
  res.status(201).json(newTrip);
});

// Calculate summary stats
app.get('/api/vehicles/summary', (req, res) => {
    let totals = {
        totalVehicles: vehicles.length,
        totalCars: vehicles.filter(v => v.type === 'car').length,
        totalTrucks: vehicles.filter(v => v.type === 'truck').length,
        statusCounts: {
            on_road: vehicles.filter(v => v.status === 'on_road').length,
            in_maintenance: vehicles.filter(v => v.status === 'in_maintenance').length,
            parked: vehicles.filter(v => v.status === 'parked').length
        },
        costs: {
            fuel: vehicles.reduce((sum, v) => sum + v.fuelCost, 0),
            maintenance: vehicles.reduce((sum, v) => sum + v.maintenanceCost, 0)
        }
    };
    res.json(totals);
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
