//proxy worker code, not running here, running on cloudflare, documentation set here
//hides api key as this code runs on cloudflare servers
//GEMINI_API_KEY is defined in cloudflare's encrypted database, assume it stores a value
//let GEMINI_API_KEY = "testing"; delete afterward, keeping for consistency
//This is gemini free tier, so it can only support ~20 to 30 people at one time (unless you use your own api key, instructions below)

/*
IF YOU WOULD LIKE TO PROXY YOUR OWN API KEY, USE YOUR OWN SEPERATE CLOUDFLARE WORKER
1. use this code and use your own api key stored as a secret in clouflare. 
2. copy and paste this code in your own worker's compiler.
3. Commit changes to the worker and copy your worker URL.
4. REPLACE THE URL IN BACKGROUND.JS WITH YOUR OWN WORKER URL.
*/
const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-lite:generateContent";
const corsObj = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
}

//keep text as JSON, consistent with background.js
//check for edge cases later
//utilize response to send accurate error info
async function worker(request, env) {
    if(request.method === "OPTIONS") { 
        const fail = {
            status: 204,
            headers:corsObj
        }
            return new Response(null, fail);
    } else if (request.method != "POST") {
        const body = JSON.stringify({ error: "method not allowed. Failed"})
        const fail = {
            status: 405,
            headers: corsObj
        }
        
        return new Response(body, fail);
    //option else if, can delete after testing, keep just in case
    } else if(typeof env.GEMINI_API_KEY != "string") {
        const body = JSON.stringify({error: "method not allowed. No API Key"})
        const fail = {
            status: 500,
            headers:corsObj
        }
        return new Response(body, fail);
    } else {
        try {
            let jsonPayload = await request.json();

            const options = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": env.GEMINI_API_KEY
                },
                body: JSON.stringify(jsonPayload),
            }
            
            const geminiResponse = await fetch(url, options);
            const gemObj = {
                status: geminiResponse.status,
                headers: {
                    "Content-Type": "application/json",
                    //cors obj stuff (ticket to get in)
                    "Access-Control-Allow-Methods": "POST, OPTIONS",
                    "Access-Control-Allow-Origin": "*",
                    //that was part of cors obj, but content-type covers it
                    //"Access-Control-Allow-Headers": "application/json",
                    "Access-Control-Max-Age": "86400"
                }
            }
            //body and status serperate from initial options
            return new Response(geminiResponse.body, gemObj);
            //handle edge cases afterward
        } catch(error) {
            console.log(error);
            const body = JSON.stringify({error: "Gemini Response failed"})
            const fail = {
                status: 400,
                headers: corsObj
            }
            return new Response(body, fail);
        }
    }
}

export default {
    async fetch(request, env) {
        let resp = await worker(request, env);
        console.log(resp);
        return resp;

    }
}
//commit, add to cloudlfare