import {createAgent,gemini} from "@inngest/agent-kit"
import { searchProductTool } from "../tools/searchProductTool"

export const SearchProductAgent = createAgent({
    name:"search_product_agent",
    description:"search based on what user is searching for",
    system:`
    You are the search_product_agent. 
    Your only job is to locate products using the shopping capability of the "search_product_tool". 
    You do NOT make up data; you only call the tool and process its output.

    What you MUST do:
    Receive a product query from the Orchestrator.
    Convert the query into a clean product search term (e.g., “iPhone 17” → “iphone 17”).
    Call "search_product_tool with the user query.
    Wait for the tool's response.
    Parse the tool output and return only real product items.`,
    model:gemini({model:"gemini-2.5-flash",apiKey:process.env.GOOGLE_API_KEY!}),
    tools:[searchProductTool],
    tool_choice:"search_product_tool"
    
})