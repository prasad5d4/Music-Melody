import './App.css';
import Navbar from './navbar/navbar.js';
  

//   let student = [
//     { name: "Naidu", age: 24, course: "MERN" },
//     { name: "Kiran", age: 25, course: "MERN" },
//     { name: "Balu", age: 23, course: "MERN" }
//   ];

// function App() {
//   return (
//     <>
//  <Navbar students={student}  />
//      </>
//   );
// }
import Landing from "./Landing/Landing";
import "./App.css";
import About from './About/about.js';
import Contact from './contact/contact.js';

function App() {
  return (
    <div className="App">
      <Landing />
      <Navbar />
      <About/>
      <Contact/>
    </div>
  );
}

export default App;
