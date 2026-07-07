import ListingCard from './ListingCard';
import { useState } from 'react';
function ListingList() {
 const [listings, setListings] = useState([
    {
        id: 1,
        title: "Beach Villa",
        location: "California",
        price: 1000000,
        beds: 4,
        baths: 3,
        sqm: 250
    },
    {
        id: 2,
        title: "Modern Apartment",
        location: "New York",
        price: 500000,
        beds: 2,
        baths: 2,
        sqm: 100
    },
 ]);

 return <div>
    {listings.map((listing) => (
        <div key={listing.id}>
            <ListingCard listing={listing} />
        </div>
    ))}
 </div>
}

export default ListingList;