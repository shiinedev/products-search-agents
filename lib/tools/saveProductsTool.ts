import { createTool } from "@inngest/agent-kit";
import z from "zod";

export const saveProductsTool = createTool({
  name: "save_products",
  description: "save products to db",
  parameters: z.object({
    groups: z.array(
      z.object({
        groupId: z.string(),
        items: z.array(
          z.object({
            title: z.string(),
            link: z.string(),
            source: z.string(),
            price: z.string(),
            imageUrl: z.string(),
            rating: z.number(),
            ratingCount: z.number(),
          })
        ),
      })
    ),
  }),
  handler: async ({ groups }, { network, step }) => {
    network.state.data.groups = groups;

    await step?.run("save_groups", async () => {
        // Todo: save to db
        console.log("Todo save To Db", groups);

      
          const { getDB } = await import('../db');
          const db = await getDB();
          const runId = network.state.data.runId;   
         
          
          if (runId) {
            const result = await db.collection('results').updateOne(
              { runId, status: 'running' },
              {
                $set: {
                  'state.groups': network.state.data.groups,
                  'progress.groups': 'completed',
                  updatedAt: new Date(),
                  completedAt:new Date()
                },
              }
            );
            
            console.log('✅ [groups] DB Update Result:', {
              matched: result.matchedCount,
              modified: result.modifiedCount
            });
          } else {
            console.error('❌ [groups] No runId in state!');
          }
        });

        return{status:"success",count:groups.length}
  },
});
