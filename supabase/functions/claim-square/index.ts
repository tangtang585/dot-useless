import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
serve(async req=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply(405,{error:"POST only"});
 try{
  const b=await req.json(),x=Number(b.x),y=Number(b.y),username=String(b.username||"").trim(),color=String(b.color||"");
  if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>999||y<0||y>999)return reply(400,{error:"Invalid square"});
  if(!username||username.length>32||!/^#[0-9a-fA-F]{6}$/.test(color))return reply(400,{error:"Check your display name and color"});
  const mode=String(b.mode||"");
  if(mode!=="math"&&mode!=="video")return reply(400,{error:"Invalid claim method"});
  if(mode==="math"){
   const q=String(b.question||"").slice(0,180),a=String(b.answer||"").slice(0,80),key=Deno.env.get("GEMINI_API_KEY");
   if(!q||!a||!key)return reply(503,{error:"Math checker is not configured yet"});
   const prompt="You are a strict arithmetic answer checker. Solve the math problem and compare it with the student's submitted answer. Return only JSON: {\\"correct\\":true} or {\\"correct\\":false}. Problem: "+q+" Student answer: "+a;
   const ai=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key="+key,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",temperature:0}})});
   if(!ai.ok)return reply(502,{error:"AI checker unavailable"});
   const result=await ai.json(),text=result.candidates?.[0]?.content?.parts?.[0]?.text||"{}";
   let verdict={correct:false};try{verdict=JSON.parse(text)}catch{}
   if(verdict.correct!==true)return reply(400,{error:"Not quite — try another answer"});
  }else{
   return reply(400,{error:"Video claims are not enabled until server-side watch verification is configured. The browser video timer alone is not secure."});
  }
  const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const {error}=await db.from("squares").insert({x,y,username,color,claim_mode:mode});
  if(error?.code==="23505")return reply(409,{error:"That square was already claimed"});
  if(error)return reply(500,{error:"Could not save claim"});
  return reply(200,{ok:true});
 }catch{return reply(400,{error:"Invalid request"})}
});