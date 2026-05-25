
function knightMoves(start, end){

    const moves = [
        [2, 1], [2, -1], [-2, 1], [-2, -1],
        [1, 2], [1, -2], [-1, 2], [-1, -2]
    
    ]

   let nextMoveSet = [];

   function moveSet(node){
     nextMoveSet = moves.map(([x , y]) =>[
    x + node[0],
    y + node[1]
   ]);



   }

   function recPath(parents, targetNode){
    const path = [];
    let currentNode = targetNode;

    while (currentNode !== null){
        path.push(currentNode);
        const currentNodestr = `${currentNode[0]},${currentNode[1]}`
        currentNode = parents.get(currentNodestr);
    }

    return path.reverse();
   }

   let queue = [];
   queue.push(start)
   const parents = new Map();
   const visited = new Set();
   const startstr = `${start[0]},${start[1]}`;
   visited.add(startstr)

   parents.set(startstr, null);

   while (queue.length > 0){
    const currentNode = queue.shift()
    const currentNodestr = `${currentNode[0]},${currentNode[1]}`
    const endstr = `${end[0]},${end[1]}`
    moveSet(currentNode)

    if (currentNodestr === endstr){
       return recPath(parents, currentNode);
    }

    
    for (const nextMove of nextMoveSet){
        if (nextMove[0] > 7 || nextMove[0] < 0 || nextMove[1] < 0 || nextMove[1] > 7) continue;
        const nextMovestr = `${nextMove[0]},${nextMove[1]}`;
        if (!visited.has(nextMovestr)) {
            visited.add(nextMovestr)
            parents.set(nextMovestr, currentNode);
            queue.push(nextMove)
        }
    }

    

    

    
   }

   
}


console.log(knightMoves([3,4],[6,7]))