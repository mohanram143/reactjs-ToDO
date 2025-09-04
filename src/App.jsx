import './App.css'
import Header from './components/Header'
import Footer from './components/Footer';
import Content from './components/Content';

function App() {

  let user = "mohanram";
  
  return (
    < div className="App">
      <Header  user  = {user}/>
      <Content />
      <Footer name = "Mohan Ram VB" />
    

    </div>
  )
}

export default App
