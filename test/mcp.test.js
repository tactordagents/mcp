import { test } from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { fileURLToPath } from "node:url";

test("stdio client lists tools and requests allocation", {timeout:20000}, async()=>{
  const client=new Client({name:"test",version:"0.1.0"});
  try {
    await client.connect(new StdioClientTransport({command:process.execPath,args:[fileURLToPath(new URL("../src/server.js",import.meta.url))]}));
    const listed=await client.listTools();
    assert.deepEqual(listed.tools.map(t=>t.name).sort(),["check_capacity","detect_conflicts","plan_execution","simulate_allocation","validate_intent"]);
    const result=await client.callTool({name:"simulate_allocation",arguments:{capacity:100,intents:[{id:"a",agent:"Treasury",amount:80},{id:"b",agent:"Liquidity",amount:50,allowPartial:true}]}});
    assert.ok(!result.isError);
    const plan=JSON.parse(result.content[0].text);
    assert.equal(plan.allocated,100);
    assert.equal(plan.deferred,30);
    const bad=await client.callTool({name:"simulate_allocation",arguments:{capacity:100,intents:[{id:"a",agent:"A",amount:1},{id:"a",agent:"B",amount:2}]}});
    assert.equal(bad.isError,true);
  } finally {await client.close();}
});
