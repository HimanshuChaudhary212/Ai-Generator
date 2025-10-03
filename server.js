
import dotenv from 'dotenv';
import OpenAI from "openai";
import express from 'express';
import run from './service/test.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

const token = process.env.GITHUB_ACCESS_TOKEN;
const endpoint = "https://models.github.ai/inference";
const model = "openai/gpt-5-mini";


const client = new OpenAI({ baseURL: endpoint, apiKey: token });

async function askOpenAI() {
  
   const response = await client.chat.completions.create({
    messages: [
        { role:"system", content: "You are a helpful assistant." },
        { role:"user", content: "What is the capital of France?" }
      ],
      model: model
    });




  console.log(response.choices[0].message.content);
}

askOpenAI().catch((err) => {
  console.error("The sample encountered an error:", err);
});

//run()

app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.get('/',(req,res)=>{
    res.status(200).send('hello');
})

app.listen(PORT, ()  => console.log(`server started at http://localhost:${PORT}`));
    