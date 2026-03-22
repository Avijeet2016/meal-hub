import { Suspense } from 'react';
import './App.css'
import Foods from './components/Foods/Foods';
import Navbar from './components/Navbar/Navbar'

const foodDataRes = fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a').then(res => res.json());

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback={<h3 style={{textAlign: "center", margin: "20px auto", color: "red", fontWeight: "bold"}}>Loading Food...</h3>}>
        <Foods foodDataRes={foodDataRes}></Foods>
      </Suspense>
    </>
  )
}

export default App
