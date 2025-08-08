export const checkWinner = (board) => {
    const lines = [
        [0, 1, 2], // Row 1 
        [3, 4, 5], // Row 2
        [6, 7, 8], // Row 3

        [0, 3, 6], // Column 1
        [1, 4, 7], // Column 2
        [2, 5, 8], // Column 3

        [0, 4, 8], // Diagonal from top-left to bottom-right
        [2, 4, 6]  // Diagonal from top-right to bottom-left
    ];

    // Loop through each possible winning 

    for (let line of lines){
        const [a, b, c] = line;
        //check if 
        //1. theres something in board[a] (not null)
        //2.board[a]==board[b]
        //3.board[a]==board[c]
        
        if (board[a] && board[a] === board[b] && board[a]=== board[c]){
            return {winner: board[a], line};
        }
    }
    // If no winner but all cells are filled, its a draw
    if(board.every(cell => cell !== null)){
        return {winner: "Draw", line: []};
    }
    // if no winner and the boeard is not full yet, return null (game continues)
    return null;
}