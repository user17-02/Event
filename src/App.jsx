import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './components/admin/Dashboard';
import Login from './components/admin/Login';
import AdminEvents from './components/admin/Events';
import EventForm from './components/admin/EventForm';
import Speakers from './components/admin/Speakers';
import SpeakerForm from './components/admin/SpeakerForm';
import Messages from './components/admin/Messages';
import Subscribers from './components/admin/Subscribers';
import Bookings from './components/admin/Bookings';

// Public Components
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Team from './components/Team';
import Pricing from './components/Pricing';
import Blog from './components/Blog';
import SinglePost from './components/SinglePost';
import PublicEvents from './components/Events';
import EventsDetails from './components/EventsDetails';
import ServiceDetails from './components/ServiceDetails';
import Contact from './components/Contact';

// User Auth Components
import UserLogin from './components/UserLogin';
import UserRegister from './components/UserRegister';
import BookingPage from './components/BookingPage';
import PaymentPage from './components/PaymentPage';
import PaymentSuccess from './components/PaymentSuccess';
import MyBookings from './components/MyBookings';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="events" element={<AdminEvents />} />
            <Route path="events/create" element={<EventForm />} />
            <Route path="events/edit/:id" element={<EventForm />} />
            <Route path="speakers" element={<Speakers />} />
            <Route path="speakers/create" element={<SpeakerForm />} />
            <Route path="speakers/edit/:id" element={<SpeakerForm />} />
            <Route path="messages" element={<Messages />} />
            <Route path="subscribers" element={<Subscribers />} />
            <Route path="bookings" element={<Bookings />} />
          </Route>

          {/* User Auth Routes */}
          <Route path="/login" element={<UserLogin />} />
          <Route path="/register" element={<UserRegister />} />
          <Route path="/book/:id" element={<BookingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/my-bookings" element={<MyBookings />} />

          {/* Public Page Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/team" element={<Team />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/single-post" element={<SinglePost />} />
          <Route path="/events" element={<PublicEvents />} />
          <Route path="/events-details" element={<EventsDetails />} />
          <Route path="/service-details" element={<ServiceDetails />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
