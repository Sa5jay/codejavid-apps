import { pre } from "framer-motion/client";

export const getAIMoveFromOpenRouter = async (board)=> {

    const systemPrompt = `
    You are an expert Tic Tac Toe player as "O".

    Your goal:
    1. If you can win, do it.
    2. If you cannot win, block the opponent's winning move.
    3. Otherwise: choose centre > corner > side.

    Only return ONE number (0-8). Do not explain.
    `
    const userPrompt =` 
    Current board : ${JSON.stringify(board)}
    Each cell is indexed like this:
    [0] [1] [2]
    [3] [4] [5]
    [6] [7] [8]

    "O" = you (AI)
    "X" = human
    null = empty cell

    What is your next move?
    `
    const getMoveFromClaude = async ()=>{
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                Authorization: `Bearer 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`,
                "Content-type": "application/json"
            },
            body:JSON.stringify({
                model:"deepseek-deepseek-r1",
                temperature:0.2,
                messages:[
                    {role:"system", content:systemPrompt},
                    {role:"user", content:userPrompt}
                ]
            })
        });
        console.log(response);

        const data = await response.json();
        console.log(data);
        
         
        const text = data.choices?.[0]?.message?.content?.trim();

        console.log(text);

        const match = text.match(/^\d+/);
        return match ? parseInt(match[0], 10) : null;
         
        
    }
    try{
        let move = await getMoveFromClaude();
        return move;
    }catch(err){
        console.log("AI", err);

        const preferredOrder = [4, 0, 2, 6, 8, 1, 3, 5, 7];
        return preferredOrder.find(i => board[i] === null ?? null);
    }
}