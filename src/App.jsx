import Header from "./components/Header";
import Footer from "./components/Footer";
//import SearchBar from "./components/SearchBar";
//import BookList from "./components/BookList";
import Login from "./pages/LogInPage";

function App() {
  return (
    <div className="bg-[#e1d7d5] min-h-screen">
      <Header />
      <Login/>

      <Footer />
    </div>
  );
}

export default App;