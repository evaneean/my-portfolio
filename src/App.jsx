import './App.css'
import logo from './assets/hero.png'
import Header from './components/Header'
import Footer from './components/Footer'
import Food from './components/Food'

function App() {

  const yourName = "Ewan";

  const currentYear = 2026;

  const favoriteColor = "green";

  return (

    <div>

      <h1>Hello</h1>
<Header />
      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p> My favorite color is {favoriteColor}</p>

      <p>This is my first React component!</p>
<Food />
     <h2>A list of the things I'm interested in learning about in React are:</h2> 
<ul>
  <li>Apps</li>
  <li>In browser websites</li>
  <li>Javascript supplements</li>
</ul>

<img src={logo} alt="React Logo" />
<Footer />
    </div>

  );

}


export default App;
