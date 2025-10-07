document.getElementById("btn").onclick = function() 
// highlight the button and set the function to do the following:

{
    let input = document.getElementById("userinput").value; 
    // define a variable (input or any name you want) and link it to the userinput ID in html

    let output = document.getElementById("output"); 
    // define a variable (output or any name you want) and link it to the output ID in html. (no .value since it has no value or not an input)


    // We're telling the computer "Hey make sure to get the user's input, and take note of the output but don't do anything with it yet. Just remember there's an output"

    let result = ''; 
    //define a variable ("result" or any name you want) and make it blank. This is needed so that result starts with a blank value.

    for (let char of input) { 
        // we used a for loop and defined the veriable char (or any name you want). "For each (variable) of input". NOTE: "of" outputs the actual input, and "in" outputs the placement of the letter.

        result += char + char; 
        // we used the result (which was blank) += (meaning add this to what's already in result [which is blank '']) char + char;

    }
    output.textContent = result; 
    // we said hey, remember the output? It's linked to a p element in html. We want to use the p element and display text. So we want the textcontent of p to be the result variable.
    
}