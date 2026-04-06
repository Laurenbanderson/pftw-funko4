import PropTypes from "prop-types";
import { useParams, Link } from "react-router-dom";
import "./details.css";
export function CollectionDetail({data}) {
    const { id } = useParams();
    console.log("params", id);
    const selectedFunko = data.find((funko) => funko.id === id);
    console.log("funko", selectedFunko);
    return (
        <>
        <Link to="/" className="Link">Return to Funko List</Link>
        <div className="flexDetail">
        <div className="imgDetail">
        <img src={selectedFunko.image} alt={selectedFunko.funko} />
        </div>
        <div className="textDetail">
        <h1 className="detailHeader">{selectedFunko.funko}</h1>
        <p className="funkoDetail"> <strong>Funko: </strong> {selectedFunko.from} </p>
        <p className="funkoDetail"> <strong>Line/series number: </strong>{selectedFunko.number} </p>
        <p className="funkoDetail"> <strong>Release year: </strong>{selectedFunko.released} </p>
        {selectedFunko.onDisplay && (<p>This Funko is on display</p>)}
        </div>
        </div>
        </>
    )
}
CollectionDetail.propTypes = {
    data: PropTypes.array
};