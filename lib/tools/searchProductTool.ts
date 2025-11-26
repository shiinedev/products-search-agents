import { db } from "@/db/drizzle";
import { product } from "@/db/schema";
import { createTool } from "@inngest/agent-kit";
import { z } from "zod";

type Product ={
    title:string,
    link:string,
    source:string,
    price:string,
    imageUrl:string,
    rating:number,
    ratingCount:number,
}

export const searchProductTool = createTool({
  name: "search_product_tool",
  description: "search based on what user is searching for",
  parameters: z.object({
    query: z.string(),
  }),
  handler: async ({ query }, { network, step }) => {
    if (!query) {
      throw new Error("query is required");
    }


    console.log("query",query);
    

   const result = await step?.run("search_query", async () => {
      try {
        
        const res = await fetch("https://google.serper.dev/shopping", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-API-KEY":process.env.SERPER_API!
          },
          body: JSON.stringify({
            q:query,
            page:1,
            num:20
          }),
        });

        if(!res.ok){
            throw new Error("something went wrong")
        }

        const result = res.json();

        return result

      } catch (error) {
        console.log(" for search product", error);
        
        throw new Error("something went wrong");
      }
    });



    const products :Product[] = [];

    if(result.shopping){
        result.shopping.map((item:Product)=>(
            products.push({
                title:item.title,
                link:item.link,
                source:item.source,
                price:item.price,
                imageUrl:item.imageUrl,
                rating:item.rating,
                ratingCount:item.ratingCount
            })
        ))
    }

    network.state.data.products = products;


    // Todo: save to db
    await step?.run('save_products', async () => {
      const { getDB } = await import('../db');
      const db = await getDB();
      const runId = network.state.data.runId;

     
        
      
      if (runId) {     
        const result = await db.collection('results').updateOne(
          { runId, status: 'running' },
          {
            $set: {
              'state.products': products,
              'progress.products': 'completed',
              updatedAt: new Date(),
            },
          }
        );

        
        console.log('✅ [Search_Products] DB Update Result:', {
          matched: result.matchedCount,
          modified: result.modifiedCount
        });
      } else {
        console.error('❌ [search_product_tool] No runId in state!');
      }
    });
  

    return {status:"success", count:products.length}

  },
});
