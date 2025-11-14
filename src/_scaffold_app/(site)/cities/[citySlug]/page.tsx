 type Params = { params: { citySlug: string } };

 export default function CityPage({ params }: Params) {
   return (
     <main>
       <h1>City: {params.citySlug}</h1>
     </main>
   );
 }

