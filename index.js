const Display=document.getElementById("Display")
function AppendToDisplay(input){
    Display.value +=input;
}
function ClearScreen(){
    Display.value="";
}
function DeleteNum(){
    Display.value=Display.value.slice(0,-1);
}
function Signchange(){
    Display.value=Display.value*-1;
}
function Result(){
    try{
    Display.value=eval(Display.value);
    }
    catch{
        Display.value="Error";
    }
}