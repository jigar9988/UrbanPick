 type Params = { params: { citySlug: string } };

 export default function CityCategoryPage({ params }: Params) {
   return (
     <main>
       <h1>Cafes in {params.citySlug}</h1>
     </main>
   );
 }

