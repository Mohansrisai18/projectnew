import { Routes, Route } from 'react-router-dom';
import Homepage from './Components/HomePage';
import AdminLogin from './Components/Admin';
import AdminSignup from './Components/Admin/AdminSignup';
import Login from './Components/Login';
import Register from './Components/Login/Userregistration';
// import Register from './Components/Register';
 import WhyChooseUs from './Components/About';
// import ExploreMenu from './Components/ExploreMenu';
// import Book from './Components/Book';
import RestaurantAdd from './Components/Admin/AddRestaurant';
import RestaurantList from "./Components/ListOfRestaurant";

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin-signup" element={<AdminSignup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Login/Userregistration" element={<Register />} />
        <Route path="/Login/Userregistration" element={<Register />} />
        <Route path="/Admin/AddRestaurant" element={<RestaurantAdd/>}/>      
         <Route path="/about" element={<WhyChooseUs />} />
         <Route path="/ListOfRestaurant" element={<RestaurantList />} />

        {/*<Route path="/explore-menu" element={<ExploreMenu />} />
        <Route path="/book" element={<Book />} />*/}
      </Routes>
    </div>
  );
}

export default App;
