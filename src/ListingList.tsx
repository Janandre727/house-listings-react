import { useState } from 'react';
function ListingList() {
 const [listings, setListings] = useState([
    {
        title: "Beach Villa"
    },
    {
        title: "Modern Apartment"
    },
 ]);

 return <div>
    {listings.map((listing) => (
        <div>
            <h2>{listing.title}</h2>
        </div>
    ))}
 </div>
}

export default ListingList;