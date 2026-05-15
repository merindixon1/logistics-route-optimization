const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Hub = require('./src/models/Hub');
const Route = require('./src/models/Route');
const User = require('./src/models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/logistics');

const seedDatabase = async () => {
  try {
    // Clear existing data
    await Hub.deleteMany();
    await Route.deleteMany();
    await User.deleteMany();

    console.log('Cleared existing data.');

    // 1. Create a test user
    const user = await User.create({
      email: 'admin@logistics.com',
      password: 'password123',
      role: 'admin'
    });

    console.log('Test User Created:', user.email, 'password123');

    // 2. Create Hubs
    const hubs = await Hub.insertMany([
      { name: 'New York Hub', locationCode: 'NY-01' }, // 0
      { name: 'Chicago Hub', locationCode: 'CHI-01' }, // 1
      { name: 'Denver Hub', locationCode: 'DEN-01' }, // 2
      { name: 'Los Angeles Hub', locationCode: 'LA-01' }, // 3
      { name: 'Seattle Hub', locationCode: 'SEA-01' }, // 4
    ]);

    console.log('Hubs Created.');

    // 3. Create Routes
    const routes = await Route.insertMany([
      // NY to CHI
      { source: hubs[0]._id, destination: hubs[1]._id, distance: 800, travelTime: 800, fuelCost: 200, trafficCondition: 'Clear' },
      // CHI to DEN
      { source: hubs[1]._id, destination: hubs[2]._id, distance: 1000, travelTime: 950, fuelCost: 250, trafficCondition: 'Moderate' }, // Has traffic
      // DEN to LA
      { source: hubs[2]._id, destination: hubs[3]._id, distance: 1000, travelTime: 1000, fuelCost: 300, trafficCondition: 'Clear' },
      // NY to DEN (Direct but longer distance, maybe faster overall if CHI has heavy traffic)
      { source: hubs[0]._id, destination: hubs[2]._id, distance: 1800, travelTime: 1700, fuelCost: 500, trafficCondition: 'Clear' },
      
      // LA to SEA
      { source: hubs[3]._id, destination: hubs[4]._id, distance: 1100, travelTime: 1050, fuelCost: 280, trafficCondition: 'Clear' },

      // CYCLE CREATION: LA -> CHI (Creates a cycle CHI -> DEN -> LA -> CHI)
      { source: hubs[3]._id, destination: hubs[1]._id, distance: 2000, travelTime: 1900, fuelCost: 600, trafficCondition: 'Heavy' },
    ]);

    console.log('Routes Created. DB Seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
