import { FaRegStar, FaStar,FaStarHalf,FaStarHalfAlt } from "react-icons/fa";

const Rating =({value, text}) => {
    return(
        <div className="rating">ERROR
[eslint] 
src\components\product.jsx
  Line 17:28:  'div' is not defined  no-undef

Search for the keywords to learn more about each error.
            <span>
                {value>=1 ? <FaStar/> : value>=0.5 ? <FaStarHalfAlt/>: <FaRegStar/>}
                </span>
             <span>
                {value>=2 ? <FaStar/> : value>=1.5 ? <FaStarHalfAlt/>: <FaRegStar/>}
                </span>

                <span>
                {value>=3 ? <FaStar/> : value>=2.5 ? <FaStarHalfAlt/>: <FaRegStar/>}
                </span>

                <span>
                {value>=4 ? <FaStar/> : value>=3.5 ? <FaStarHalfAlt/>: <FaRegStar/>}
                </span>

                <span>
                {value>=5 ? <FaStar/> : value>=4.5 ? <FaStarHalfAlt/>: <FaRegStar/>}

                </span>
           <span className="rating-text">{text && text} </span>
        </div>
    )
}
export default Rating