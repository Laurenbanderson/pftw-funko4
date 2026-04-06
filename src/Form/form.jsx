import { useForm } from "react-hook-form";
import "./form.css";
export function NewFunkoForm(props) {
    const {addFunkoFn} = props;

    const { register, handleSubmit, formState:{errors} } = useForm();

    return (
       <div className="formStyle">
        <h3 className="formTitle">Add your own Funko!</h3>
        <form onSubmit={handleSubmit(addFunkoFn)}>
          <div className="form-group">
            <label htmlFor="funkoName">Funko</label>
            <input id="funkoName" {...register("funko", {required: true})} />
            {errors.funko && (<p className="error">A Funko name is required </p>)}
          </div>
          <div className="form-group">
            <label htmlFor="from">Character is from: </label>
            <input id="from" {...register("from")} />
          </div>
          <div className="form-group">
            <label htmlFor="funkoImage">Image: </label>
            <input id="image" {...register("image", {required: true}) } />
            {errors.image && (<p className="error">An image is required</p>)}
          </div>
          <div className="form-group">
            <label htmlFor="number">Line/series number: </label>
            <input id="number" {...register("number")} />
          </div>
          <div className="form-group">
            <label htmlFor="year">Year released: </label>
            <select id="year" {...register("released")}>
            <option value="2010">2010</option>
            <option value="2011">2011</option>
            <option value="2012">2012</option>
            <option value="2013">2013</option>
            <option value="2014">2014</option>
            <option value="2015">2015</option>
            <option value="2016">2016</option>
            <option value="2017">2017</option>
            <option value="2018">2018</option>
            <option value="2019">2019</option>
            <option value="2020">2020</option>
            <option value="2021">2021</option>
            <option value="2022">2022</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="onDisplay">Funko is on display </label>
            <input id="onDisplay" type="checkbox" {...register("onDisplay")} />
          </div>
          <button type="submit">Add Funko</button>
          
        </form>
      </div> 
    )

}

