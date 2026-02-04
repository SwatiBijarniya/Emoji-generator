const emojis = [
    {symbol:"😀", name:"Happy Face"},
    {symbol:"😂", name:"Laughing"},
    {symbol:"😍", name:"Heart Eyes"},
    {symbol:"😎", name:"Cool"},
    {symbol:"😭", name:"Crying"},
    {symbol:"🤯", name:"Mind Blown"},
    {symbol:"🥳", name:"Party"},
    {symbol:"🤖", name:"Robot"},
    {symbol:"👻", name:"Ghost"},
    {symbol:"🔥", name:"Fire"},
    {symbol:"😴", name:"Sleepy"},
    {symbol:"🤩", name:"Star Eyes"},
    {symbol:"😡", name:"Angry"},
    {symbol:"🐱", name:"Cat"},
    {symbol:"🦄", name:"Unicorn"},
    {symbol:"🍕", name:"Pizza"},
    {symbol:"🚀", name:"Rocket"}
];

function generateEmoji(){

    let random = Math.floor(Math.random() * emojis.length);

    document.getElementById("emoji").innerText = emojis[random].symbol;
    document.getElementById("name").innerText = emojis[random].name;

}
