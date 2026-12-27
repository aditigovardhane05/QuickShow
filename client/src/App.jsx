import { Route,Routes, useLocation } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Navbar from "./components/Navbar.jsx"
import Movies from "./pages/Movies.jsx"
import MovieDetails from "./pages/MovieDetails.jsx"
import SeatLayout from "./pages/SeatLayout.jsx"
import MyBookings from "./pages/MyBookings.jsx"
import Favorite from "./pages/Favorite.jsx"
import { Toaster } from "react-hot-toast"
import Footer from "./components/Footer.jsx"
import Layout from "./pages/Admin/Layout.jsx"
import DashBoard from "./pages/Admin/DashBoard.jsx"
import AddShows from "./pages/Admin/AddShows.jsx"
import ListShows from "./pages/Admin/ListShows.jsx"
import ListBookings from "./pages/Admin/ListBookings.jsx"


function App() {

  const isAdminRoute = useLocation().pathname.startsWith("/admin")
  return (
    <>
      <Toaster/>
      {!isAdminRoute && <Navbar/>}
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/movies" element={<Movies/>}/>
        <Route path="/movies/:id" element={<MovieDetails/>}/>
        <Route path="/movies/:id/:date" element={<SeatLayout/>}/>
        <Route path="/myBookings" element={<MyBookings/>}/>
        <Route path="/favorite" element={<Favorite/>}/>
        <Route path="/admin/*" element={<Layout/>}>
          <Route index element={<DashBoard/>}/>
          <Route path="list-shows" element={<ListShows/>}/>
          <Route path="list-bookings" element={<ListBookings/>}/>
          <Route path="add-shows" element={<AddShows/>}/>
        </Route>
      </Routes>
      {!isAdminRoute && <Footer/>}
    </>
  )
}

export default App



// import { useLocation } from "react-router-dom";
// import Navbar from "./components/Navbar.jsx";

// function App() {
//   const location = useLocation();

//   return (
//     <>
//       <Navbar />
//       <h1>QuickShow</h1>
//       <p>Current URL: {location.pathname}</p>
//     </>
//   );
// }

// export default App;