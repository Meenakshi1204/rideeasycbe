// Simulating a database delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const USERS_KEY = 'rideeasy_users';
const RIDES_KEY = 'rideeasy_rides';
const CURRENT_USER_KEY = 'rideeasy_current_user';

// Seed initial data if empty
const seedData = () => {
    if (!localStorage.getItem(USERS_KEY)) {
        const users = [
            { id: '1', name: 'Rider User', email: 'rider@test.com', password: 'password', role: 'rider', mobile: '9999999999' },
            { id: '2', name: 'Driver User', email: 'driver@test.com', password: 'password', role: 'driver', mobile: '8888888888' },
            { id: '3', name: 'Admin User', email: 'admin@test.com', password: 'password', role: 'admin', companyId: 'COMP01' },
        ];
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
};

seedData();

export const mockApi = {
    login: async (email, password) => {
        await delay(800);
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const user = users.find((u) => u.email === email && u.password === password);
        if (!user) throw new Error('Invalid credentials');

        // Persist session
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        return user;
    },

    register: async (userData) => {
        await delay(1000);
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        if (users.find((u) => u.email === userData.email)) {
            throw new Error('User already exists');
        }

        const newUser = { ...userData, id: Date.now().toString() };
        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        return newUser;
    },

    logout: async () => {
        await delay(500);
        localStorage.removeItem(CURRENT_USER_KEY);
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    },

    // RIDE OPERATIONS
    bookRide: async (rideDetails) => {
        await delay(1000);
        const rides = JSON.parse(localStorage.getItem(RIDES_KEY) || '[]');
        const newRide = {
            ...rideDetails,
            id: Date.now().toString(),
            status: 'Requested',
            driverId: null,
            createdAt: new Date().toISOString(),
        };
        rides.push(newRide);
        localStorage.setItem(RIDES_KEY, JSON.stringify(rides));
        return newRide;
    },

    getMyRides: async (userId, role) => {
        await delay(500);
        const rides = JSON.parse(localStorage.getItem(RIDES_KEY) || '[]');
        if (role === 'rider') return rides.filter(r => r.userId === userId).reverse();
        if (role === 'driver') return rides.filter(r => r.status === 'Requested' || r.driverId === userId).reverse();
        if (role === 'admin') return rides; // Filter by company logic if needed
        return [];
    },

    updateRideStatus: async (rideId, status, driverId = null) => {
        await delay(500);
        const rides = JSON.parse(localStorage.getItem(RIDES_KEY) || '[]');
        const rideIndex = rides.findIndex(r => r.id === rideId);
        if (rideIndex === -1) throw new Error('Ride not found');

        const updatedRide = { ...rides[rideIndex], status };
        if (driverId) updatedRide.driverId = driverId;

        rides[rideIndex] = updatedRide;
        localStorage.setItem(RIDES_KEY, JSON.stringify(rides));
        return updatedRide;
    },

    submitSupportForm: async (data) => {
        await delay(1000);
        const messages = JSON.parse(localStorage.getItem('rideeasy_support_messages') || '[]');
        const newMessage = {
            ...data,
            id: Date.now().toString(),
            createdAt: new Date().toISOString()
        };
        messages.push(newMessage);
        localStorage.setItem('rideeasy_support_messages', JSON.stringify(messages));
        return newMessage;
    }
};
