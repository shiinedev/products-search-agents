import { searchProductNetwork } from "@/lib/agents/network";
import { inngest } from "./client";


export const searchProduct = inngest.createFunction(
    {id:"search_product_workflow",retries:2},
    {
        event:"ai.agents/run"
    },
    async ({event}) =>{

        const {query,runId} = event.data;

        console.log("runId",runId);
        

        try {
            
            const result = await searchProductNetwork.run(query,{
                state:{
                    data:{
                        runId                    
                    }
                }
            });
           
        //     return {
        //        success:true,
        //        result:result.state.data
        //    }
        } catch (error) {
            console.log("error runing agent",error);
            throw error
            
        }
        

    }
)