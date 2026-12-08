// import React from "react";
// import ReactDOM from "react-dom/client"

// import Navbar from "./task1/Navbar";
// import Banner from "./task1/Banner";
// import Categories from "./task1/Categories";
// import FoodCard from "./task1/FoodCard";
// import Offers from "./task1/Offers";
// import Footer from "./task1/Footer";

// import "./App.css";

// function App() {

//   const foodItems = [
//     {
//       name: "Margherita Pizza",
//       price: 199,
//       rating: 4.5,
//       image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
//     },
//     {
//       name: "Cheese Burger",
//       price: 149,
//       rating: 4.7,
//       image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
//     },
//     {
//       name: "Chicken Biryani",
//       price: 249,
//       rating: 4.8,
//       image: "https://plus.unsplash.com/premium_photo-1694141252774-c937d97641da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
//     },
//     {
//       name: "Chocolate Cake",
//       price: 129,
//       rating: 4.6,
//       image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
//     }
//   ];

//   return (
//     <div>
//       <Navbar />

//       <Banner />

//       <Categories />

//       <section className="popular-food">
//         <h2>Popular Dishes</h2>

//         <div className="food-container">
//           {foodItems.map((food, index) => (
//             <FoodCard
//               key={index}
//               name={food.name}
//               price={food.price}
//               rating={food.rating}
//               image={food.image}
//             />
//           ))}
//         </div>
//       </section>

//       <Offers />

//       <Footer />
//     </div>
//   );
// }

// export default App;





// task-3
// import React, { Component } from 'react';
// import PropEx from './task2/Props';
// import './App.css';

// let cards = [
//   {
//     url: "https://tse4.mm.bing.net/th/id/OIP.KqzJFc1o7C3COPqb2FAC_gHaJQ?r=0&pid=Api&h=220&P=0"
//   },
//   {
//     url: "https://tse4.mm.bing.net/th/id/OIP.-Jfn8kfLhv1YJ8oX8cje8gHaLH?r=0&pid=Api&h=220&P=0"
//   },
//   {
//     url: "https://tse2.mm.bing.net/th/id/OIP.2H5SRsxjxjRTrUEwQy-S7wHaLH?r=0&pid=Api&h=220&P=0"
//   },
//   {
//     url: "https://tse4.mm.bing.net/th/id/OIP.kA5Zt27qQCdDD5bpi9DicAHaJQ?r=0&pid=Api&h=220&P=0"
//   },
//   {
//     url: "https://tse1.mm.bing.net/th/id/OIP.96LbnTGhu1DXphq8d1bHowHaHa?r=0&pid=Api&h=220&P=0"
//   },
//   {
//     url: "https://m.media-amazon.com/images/M/MV5BZWFiMzEzZTQtZjFiZC00YjhjLTk3Y2QtYzA2MjE4MmRiNzdmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
//   },
//   {
//     url: "https://tse2.mm.bing.net/th/id/OIP.A5Z2PcTo3WunZ1zt8QSIgAHaJQ?r=0&pid=Api&h=220&P=0"
//   },
//    {
//     url: "https://tse3.mm.bing.net/th/id/OIP.IdrH9mQ9cOkeQuBRIVaUBgHaFj?r=0&pid=Api&h=220&P=0"
//   },
//   {
//     url: "https://tse2.mm.bing.net/th/id/OIP.hnCDLy8tTMSvKFj20tWLzgAAAA?r=0&pid=Api&h=220&P=0"
//   }
//   ,
//    {
//     url: "https://tse2.mm.bing.net/th/id/OIP.5DcfTIdM9N7suPh7cSNxoAHaJQ?r=0&pid=Api&h=220&P=0"
//   }
// ];

// export default class App extends Component {
//   render() {
//     return (
//       <div className="card-container">
//   {cards.map((cv, index) => {
//     return (
//       <PropEx
//         key={index}
//         url={cv.url}
//         number={index + 1}
//       />
//     );
//   })}
// </div>
//     );
//   }
// }