import { useState } from "react";
import { useFormik } from "formik"; 

 const validate = values => {
   const errors = {};
   if (!values.username) {
     errors.username = 'Username can not be empty!';
   }
   return errors;
}

export default function CommentsForm({ addNewComment }) {
    // let [formData, setformData] = useState ({
    //     username : "",
    //     remarks : "",
    //     rating : 5
    // });

    const formik = useFormik({
        initialValues: {
        username : "",
        remarks : "",
        rating : 5,
     },
     validate,
     onSubmit: (values, { resetForm }) => {
        addNewComment(values);
        resetForm();  
     },
   });

    // let handleInputChange = (event) => {
    //     setformData ((currData) => {
    //         return {...currData, [event.target.name] : event.target.value}
    //     });
    // };

    // let handleSubmit = (event) => {
    //     console.log(formData);
    //     addNewComment(formData);
    //     event.preventDefault();
    //     setformData({
    //     username : "",
    //     remarks : "",
    //     rating : 5
    // });
    // };

    return(
        <div>
            <h4><u>Leave a Comment..</u></h4>
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="username">Username : </label>
                <input 
                    placeholder="username" 
                    type="text" 
                    id="username"
                    name="username"
                    value={formik.values.username}
                    onChange={formik.handleChange}/>
                <br/><br/>
                {formik.errors.username ? 
                <p style={{color: "red"}}>{formik.errors.username}</p> : null}
                <br />
                <label htmlFor="remarks">Add Remarks : </label>
                <textarea 
                    placeholder="Remarks :" 
                    id="remarks"
                    name="remarks"
                    value={formik.values.remarks}
                    onChange={formik.handleChange}>
                </textarea>
                <br/><br/>
                <label htmlFor="rating">Ratings : </label>
                <input
                    type="number" 
                    id="rating"
                    min={1} max={5} 
                    name="rating"
                    value={formik.values.rating}
                    onChange={formik.handleChange}
                    />
                <br/><br/>
                <button type="submit">Add Comment</button>
                <hr />
            </form>
        </div>
    )
}