 function ListingCard(
    props: { 
    listing: {
     title: string,
     location: string, 
     price: number, 
     beds: number, 
     baths: number, 
     sqm: number 
    }
}
) 
{
 return <div>
      <h2>{props.listing.title}</h2>
      <p>{props.listing.location}</p>
      <p>${props.listing.price.toLocaleString()}</p>
      <p>{props.listing.beds} beds, {props.listing.baths} baths, {props.listing.sqm} sqm</p>
  </div>;
}

export default ListingCard;