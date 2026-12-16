import { createClient, validateIntent } from "@tactordagents/sdk";
import * as z from "zod/v4";

const units=z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
const intent=z.object({
  id:z.string().min(1).max(128),
  agent:z.string().min(1).max(128),
  amount:units,
  priority:units.optional(),
  allowPartial:z.boolean().optional()
}).strict();
const inputSchema=z.object({capacity:units,intents:z.array(intent).max(1000)}).strict();
const annotations={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false};
const ok=value=>({content:[{type:"text",text:JSON.stringify(value)}]});
const safe=fn=>async args=>{
  try{return ok(fn(args));}
  catch(error){return {isError:true,content:[{type:"text",text:error instanceof Error?error.message:"Invalid input"}]};}
};

export function registerTools(server){
  server.registerTool("validate_intent",{
    description:"Validate one proposed resource request. Does not authenticate or execute.",
    inputSchema:z.object({intent}).strict(),annotations
  },safe(({intent})=>({errors:validateIntent(intent)})));
  for(const [name,method,description] of [
    ["check_capacity","checkCapacity","Compare requested units with a finite local budget."],
    ["simulate_allocation","simulateAllocation","Compute deterministic allocation and deferred units."],
    ["detect_conflicts","detectConflicts","Identify capacity constraints in proposed intents."],
    ["plan_execution","planExecution","Compute an illustrative ordered allocation plan; never submit transactions."]
  ]){
    server.registerTool(name,{description,inputSchema,annotations},safe(({capacity,intents})=>createClient({capacity})[method](intents)));
  }
}
