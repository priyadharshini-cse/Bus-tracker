# Chennai MTC Bus Tracker - Real-time Bus Location System

A modern web application for tracking Chennai Metropolitan Transport Corporation (MTC) buses in real-time with OTP authentication and live location updates.

## 🚌 Features

### 🔐 Authentication System
- **Phone Number Login**: Users enter their phone number to receive OTP
- **30-Second OTP Timer**: Secure verification with time-limited access
- **Resend OTP**: Option to resend OTP if needed
- **Session Management**: Persistent login with localStorage

### 🚌 Chennai MTC Bus Search & Tracking
- **Dual Search Options**:
  - Search by Bus Number (A1, B2, C3, D4, E5, F6, G7, H8, I9, J10)
  - Search by Route (e.g., "Central to Airport", "Anna Nagar to T. Nagar")
- **Real-time Location**: Live GPS tracking with Chennai map integration
- **Seat Availability**: Current seat count with visual indicators
- **Status Indicators**:
  - 🟢 Available (10+ seats)
  - 🟡 Limited Seats (1-10 seats)
  - 🔴 Overloaded (0 seats)

### 🗺️ Interactive Chennai Map
- **Live Bus Location**: Real-time marker on Chennai map
- **Bus Information Popup**: Detailed bus info on marker click
- **Automatic Updates**: Location updates every 5 seconds
- **Responsive Design**: Works on desktop and mobile

### 📱 Modern UI/UX
- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Professional transitions and effects
- **Loading States**: Visual feedback during operations
- **Notification System**: Success, error, and warning messages
- **Clean Interface**: Modern gradient design with intuitive navigation

## 🚌 Available Chennai MTC Buses

### Bus Routes & Information:

| Bus No. | Route | Current Status | Available Seats | Driver |
|---------|-------|----------------|------------------|---------|
| **A1** | Central Railway Station to Chennai Airport | 🟢 Available | 18/50 | Rajesh Kumar |
| **B2** | Anna Nagar to T. Nagar | 🟡 Limited | 5/45 | Priya Sharma |
| **C3** | Tambaram to Central | 🔴 Overloaded | 0/40 | Suresh Reddy |
| **D4** | Chennai Central to Marina Beach | 🟢 Available | 22/50 | Lakshmi Devi |
| **E5** | Velachery to T. Nagar | 🟡 Limited | 3/45 | Karthik Menon |
| **F6** | Adyar to Central | 🔴 Overloaded | 0/40 | Anita Patel |
| **G7** | Chennai Airport to Central | 🟢 Available | 15/50 | Ravi Chandran |
| **H8** | Mylapore to Anna Nagar | 🟡 Limited | 8/45 | Deepa Nair |
| **I9** | T. Nagar to Velachery | 🔴 Overloaded | 0/40 | Mohan Raj |
| **J10** | Central to Thiruvanmiyur | 🟢 Available | 25/50 | Sunita Rao |

### Popular Search Routes:
- **Central to Airport**: A1, G7
- **Anna Nagar to T. Nagar**: B2
- **Tambaram to Central**: C3
- **Central to Marina Beach**: D4
- **Velachery to T. Nagar**: E5
- **Adyar to Central**: F6
- **Mylapore to Anna Nagar**: H8
- **T. Nagar to Velachery**: I9
- **Central to Thiruvanmiyur**: J10

## 🗺️ Chennai Locations Covered

The application covers major Chennai locations with accurate GPS coordinates:

- **Central Railway Station** (13.0827, 80.2707)
- **Chennai Airport** (12.9941, 80.1709)
- **T. Nagar** (13.0418, 80.2341)
- **Anna Nagar** (13.0843, 80.2489)
- **Tambaram** (12.9249, 80.1272)
- **Marina Beach** (13.0418, 80.2341)
- **Velachery** (12.9816, 80.2200)
- **Adyar** (13.0067, 80.2206)
- **Mylapore** (13.0339, 80.2620)
- **Thiruvanmiyur** (12.9941, 80.1709)

## 🚀 How to Use

### 1. Login Process
1. Open `http://localhost:3000` in your web browser
2. Enter your phone number
3. Click "Send OTP"
4. Enter the 6-digit OTP within 30 seconds
5. Click "Verify OTP" to access the system

### 2. Search for Chennai MTC Buses
1. Choose search method:
   - **Bus Number**: Enter specific bus number (A1, B2, C3, etc.)
   - **Route**: Enter route description (e.g., "Central to Airport")
2. Click "Search Bus"
3. View results with live location and seat availability

### 3. Track Bus Location
- Interactive Chennai map shows current bus position
- Click on bus marker for detailed information
- Real-time updates every 5 seconds
- Color-coded status indicators

## 🛠️ Technical Features

### Real-time Simulation
- Bus locations update every 5 seconds
- Seat availability changes randomly
- Status updates based on seat count
- Smooth map animations

### Security Features
- OTP-based authentication
- Session management
- Input validation
- Secure form handling

### Performance
- Optimized map rendering
- Efficient DOM updates
- Responsive design
- Fast loading times

## 📱 Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. **Clone or download the project**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Open your browser** and go to `http://localhost:3000`

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Demo Data

The application includes realistic Chennai MTC data for testing:

### Bus Status Distribution:
- **Available Buses**: A1, D4, G7, J10 (4 buses)
- **Limited Seats**: B2, E5, H8 (3 buses)
- **Overloaded**: C3, F6, I9 (3 buses)

### Real-time Features:
- **Live GPS Tracking**: Buses move realistically across Chennai
- **Seat Availability**: Changes dynamically every 5 seconds
- **Status Updates**: Automatic status changes based on seat count
- **Map Integration**: Interactive Chennai map with bus markers

## 🔧 Customization

### Adding New Buses
To add new Chennai MTC buses, update the `mockBuses` object in `app/page.tsx`:

```typescript
'K11': {
  id: 'K11',
  route: 'Your Route Name',
  currentLocation: { lat: 13.XXXX, lng: 80.XXXX },
  nextStop: 'Next Stop Name',
  availableSeats: 20,
  totalSeats: 50,
  status: 'available',
  driver: 'Driver Name',
  lastUpdate: new Date()
}
```

### Adding New Routes
Update the `mockRoutes` object to include new route mappings:

```typescript
'your route name': ['K11', 'L12']
```

## 🌟 Future Enhancements
- Real SMS integration for OTP
- Database integration with Chennai MTC API
- User accounts and preferences
- Push notifications for bus arrivals
- Route planning and optimization
- Favorites and history
- Multi-language support (Tamil/English)
- Integration with Chennai Metro and other transport modes

## 📞 Support
For questions or issues related to Chennai MTC bus tracking, please refer to the code comments or create an issue in the project repository.

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

---

**Note**: This is a demonstration application with simulated data. For production use with real Chennai MTC data, integration with official MTC APIs would be required.