import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Filter from './components/Filter'
import Cards from './components/Cards'
import { filterData,apiUrl } from './data'
import { toast } from 'react-toastify'
import Spinner from './components/Spinner'

function App() {

  const[courses,setCourses]=useState([])
  const[loading,setLoading]=useState(false)
  const[category,setCategory]=useState(filterData[0].title)
  

  const fetchData = async() =>{
    try{
      setLoading(true);
      const res = await fetch(apiUrl);
      const output = await res.json();
      //store data to a variable
      console.log(output)
      setCourses(output.data);
    }
    catch(err){
      toast.error("Something went worng!");
    }
    setLoading(false);
  }

  useEffect(()=>{
    fetchData()
  },[])

  return (
     <div className="min-h-screen flex flex-col bg-[#4a4e69]">
      <div>
        <Navbar/>
      </div>
      <div className="bg-[#4a4e69]">
        <Filter filterData={filterData} category={category} setCategory={setCategory}/>
      </div>
      <div className="w-11/12 max-w-300
        mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
        {loading ? (<Spinner/>) : (<Cards courses={courses} category={category}/>)}
      </div>
     </div>
  )
}

export default App
