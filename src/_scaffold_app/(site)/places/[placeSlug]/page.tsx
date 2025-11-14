 type Params = { params: { placeSlug: string } };

 export default function PlaceDetailsPage({ params }: Params) {
   return (
     <main>
       <h1>Place: {params.placeSlug}</h1>
     </main>
   );
 }

