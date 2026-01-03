import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Team from "./components/Team";
import Matches from "./components/Matches";
import Videos from "./components/Videos";
import Sponsorship from "./components/Sponsorship";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <div style={{ marginTop: "80px" }}>
        <Home />
        <Team />
        <Matches />
        <Videos />
        <Sponsorship />
        <Contact />
      </div>
    </>
  );
}

export default App;


