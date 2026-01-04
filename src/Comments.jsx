import { useState } from "react";
import "./Comments.css"
import CommentsForm from "./CommentsForm";

export default function Comments() {
 let [comments, setComments] = useState([{
    username: "@neha",
    remarks: "Great job!",
    rating: 4
},
]);

 let addNewComment = (comment) => {
    setComments((currComments) => [...currComments, comment]);
 };

 return (
    <>
        <div>
            <h3><u>All Comments</u></h3> 
            {comments.map((comment, idx) => {
                return (
                    <div className="comment" key={idx}>
                        <span>{comment.remarks}</span>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <span>(rating = {comment.rating})</span>
                        <br/>
                        <p>- {comment.username}</p>
                    </div>
                );
            })}
        </div>
        <hr></hr>
        <CommentsForm addNewComment={addNewComment}/>
     </>
 );   
};