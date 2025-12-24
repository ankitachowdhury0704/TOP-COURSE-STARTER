import { useState } from "react";
import Card from "./Card";

const Cards = ({ courses, category}) => {
  const [likedCourse, setLikedCourse] = useState([]);
  const getCourses = () => {
    if (category === "All") {
      let allCourses = [];
      Object.values(courses).forEach((courseCategory) => {
        courseCategory.forEach((course) => {
          allCourses.push(course);
        });
      });
      return allCourses;
    } 
    else {
      //particular category k data render hoga
      return courses[category] || [];
    }
  };
  
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {getCourses()?.map((course) => {
        return (
          <Card
            key={course.id}
            course={course}
            likedCourse={likedCourse}
            setLikedCourse={setLikedCourse}
          />
        );
      })}
    </div>
  );
};
export default Cards;
