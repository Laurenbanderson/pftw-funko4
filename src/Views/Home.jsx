import { useState } from "react";
import { nanoid } from "nanoid";

import Masthead from "../Masthead/Masthead";
import ItemCard from "../ItemCard/ItemCard";
import collectionData from "../assets/FunkoData.json";

export function Home() {

const [collection, setCollection] = useState(collectionData);


function deleteCard(id) {
  console.log("delete me", id);
  const updatedArray = collection.filter((funko) => {
    return funko.id !== id;
  });
  setCollection(updatedArray)
}
function duplicateCard(id) {
  console.log("duplicate me", id);
  const  matchingCard = collection.find((funko) => {
    return funko.id === id
  });
  const updatedCollection = {...matchingCard, id: nanoid()}
  setCollection([...collection, updatedCollection]);
}
return(

        <>
        <div className="page">
       {/* Masthead goes here */}
       <Masthead />
          <div className="collection">
            {collection.map((funko) => {
              return (
                <ItemCard
                key={funko.id}
                deleteFn={deleteCard}
                duplicateFn={duplicateCard}
                {...funko} />
              )
            })}
          </div>
        </div>
        </>
)
}