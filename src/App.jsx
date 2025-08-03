import './App.css'
import { Navbar } from './components/navbar.jsx'
function App() {


  return (
    <>
      <div className='flex flex-col md:flex-row h-screen'>
        <div  className='w-full md:w-1/3 bg-gray-50 overflow-y-auto'>
        <ul className='list-none p-0 m-0'>
          <li className='p-4 border-b border-gray-200 hover:bg-gray-100 cursor-pointer'>Item 1</li>
          <li className='p-4 border-b border-gray-200 hover:bg-gray-100 cursor-pointer'>Item 2</li>
          <li className='p-4 border-b border-gray-200 hover:bg-gray-100 cursor-pointer'>Item 3</li>
          <li className='p-4 border-b border-gray-200 hover:bg-gray-100 cursor-pointer'>Item 4</li>
          <li className='p-4 border-b border-gray-200 hover:bg-gray-100 cursor-pointer'>Item 5</li>
        </ul>
        </div>
        <div  className='w-full  md:w-2/3 bg-white p-8 shadow-md'>
          <Navbar />
          <h1 className='text-2xl font-bold mb-4'>Main Content</h1>
          
        </div>
      </div>
    </>
  )
}

export default App
