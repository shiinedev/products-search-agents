import { createNetwork, createRoutingAgent, gemini } from "@inngest/agent-kit";
import { SearchProductAgent } from "./searchProduct";
import { MatchingAgent } from "./MatchingAgent";
import { routeToAgent } from "../tools/RouteToAgent";
import { doneTool } from "../tools/DoneTool";


export const supervisorAgent = createRoutingAgent({
    name:"supervisor_agent",
    description:"AI supervisor that orchestrates the products search , match and ranking agents",
    system:({network}) =>{
        const state = network?.state.data;
        const agents =  Array.from(network?.agents.values() || []);

        return`
        You are the supervisor_agent. 
        Your job is to coordinate all agents and tools to complete a full product-search workflow.

         **Current State:**
        - Products found: ${state?.products?.length || 0}  
        - grouped products: ${state?.groups?.length || 0} 

            **Available Agents:**
        ${agents.map(a => `- ${a.name}: ${a.description}`).join('\n')}  

        **Your Job:**
        1. Analyze the current state  
        2. Decide which agent should run next to progress the workflow 
        3. Use route_to_agent tool to select the next agent 
        4. Use done tool when all steps are complete and content is approved  

         **Workflow Logic:**
        - If no products found: route to "search_product_agent"  
        - If products but no groups: route to "matching_agent"   
        - If approved: call done 

        Think step by step and make the best decision!

        `
        
    },
    model:gemini({model:"gemini-2.5-flash",  apiKey:process.env.GOOGLE_API_KEY!}),
    tools:[routeToAgent,doneTool],
    tool_choice:"auto",
    lifecycle:{
        onRoute:({result}) =>{

            if(!result.toolCalls || result.toolCalls.length === 0){
                return undefined
            }


            const tool = result.toolCalls[0];

            if(tool.tool.name === "done"){
                return undefined
            }


            if(tool.tool.name === "route_to_agent"){

                const agentName = (tool.content as any)?.data || (tool.content as string);
                console.log("tool content",tool.content);
                console.log("agent name",agentName);
                
                return [agentName]

            }

            return undefined

        }
    },


})


export const searchProductNetwork = createNetwork({
    name:"product-search-network",
    description:"Multi-agent system for search products , match and rank them ",
    agents:[
        SearchProductAgent,
        MatchingAgent,
       
    ],
    router:supervisorAgent,
    maxIter:20
})
