import React from "react";
import { FcLike,FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";

const Card = ({ course,likedCourse,setLikedCourse}) => {

const handleLike = () =>{
    if(likedCourse.includes(course.id)){
        //already present hai toh remove kar do
        setLikedCourse((prev)=>prev.filter((id)=>id!==course.id))
        toast.warning("like removed!")
    }
    else{
        //if Liked array is empty
        if(likedCourse.length === 0){
            setLikedCourse([course.id])
        }
        //course liked array m present nahi hai toh push kar do
        else{
            setLikedCourse((prev)=>[...prev,course.id])
        }
        toast.success("liked sucessfully!")
    }
}

  return (
    <div className='w-[300px] bg-[#22223b] bg-opacity-80 rounded-md overflow-hidden'>
      <div className='relative'>
        <img src={course.image.url} alt={course.image.alt} />

        <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-12px]
            grid place-items-center'>
          <button onClick={()=>handleLike()}>
            {!likedCourse.includes(course.id) ? (<FcLikePlaceholder fontSize="1.75rem"/>) : (<FcLike fontSize="1.75rem" />)}
          </button>
        </div>
      </div>

      <div className='p-4'>
        <p className="text-white font-semibold text-lg leading-6">{course.title}</p>
        <p className='mt-2 text-white'>
            {course.description.length > 100 ? (course.description.substr(0,100)) + '...' : (course.description)}
        </p>
      </div>
    </div>
  );
};

export default Card;
