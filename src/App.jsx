import Header from "./components/Header";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Student from "./Pages/Student";
import Contact from "./Pages/Contact";
function App(){
return(
<>
<Header />
<Navbar />
<Home />
<Student 
name="John"
department="IT"
age="19"/>
<Contact 
address="Erode"
contact="2348972389472"
email="ABC@gmail.com"/>
<Footer />
</>
)
}
export default App;
