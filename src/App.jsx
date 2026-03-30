import React from "react";
import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Card img="/1.jpg" name="Kristina Bellis" stars={4} />
      <Card img="/2.jpg" name="Stephen Mario" stars={3} />
      <Card img="/3.jpg" name="David Chrish" stars={2} />
    </div>
  );
}

export default App;