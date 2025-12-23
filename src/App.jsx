import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ItemList from './components/ItemList'
import ItemDetail from './components/ItemDetail'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ItemList />} />
        <Route path='items/:id' element={<ItemDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
