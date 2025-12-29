// place files you want to import through the `$lib` alias in this folder.

export const playerGridPositions = [
    {
        column: 3,
        row: 1
    },
    {
        column: 3,
        row: 5
    },
    {
        column: 5,
        row: 3
    },
    {
        column: 1,
        row: 3
    }
]

export function shuffle(array: []) {
    //   set the index to the arrays length
    let i = array.length,
        j,
        temp;
    //   create a loop that subtracts everytime it iterates through
    while (--i > 0) {
        //  create a random number and store it in a variable
        j = Math.floor(Math.random() * (i + 1));
        // create a temporary position from the item of the random number
        temp = array[j];
        // swap the temp with the position of the last item in the array
        array[j] = array[i];
        // swap the last item with the position of the random number
        array[i] = temp;
    }
    // return[execute] the array when it completes::don't really need the console.log but helps to check
    return array;
}
