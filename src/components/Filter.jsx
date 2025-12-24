const Filter = ({filterData,category,setCategory}) => {

    const handleCourseDataFilter = (title) =>{
        console.log("title", title)
        setCategory(title);
    }
  
    return (
    <div className="w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center">
        {filterData.map((data)=>{
            return <button 
            className={`text-lg px-2 py-1 rounded-md font-medium 
            text-white bg-black hover:bg-gray-500  transition-all duration-300
            ${category === data.title ? "bg-black/60 border-2 border-white"
                : "bg-black/30 border-0" }`
        }
            key={data.id} onClick={()=>handleCourseDataFilter(data.title)}>{data.title}</button>
        })}
    </div>
    )
}
export default Filter