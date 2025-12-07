
const input = document.querySelector("#input");
const add = document.querySelector("#Add");
const remove = document.querySelector("#Delete");
const edit = document.querySelector("#Edit");
const text = document.querySelector("#text");


//add button 

add.addEventListener("click",(e)=>{
    e.preventDefault();

    if(input.value== ''){
        alert("Hay ! You Have No Add This Items")
        return;
    }

    const option = new Option(input.value , input.value);

    text.add(option)
    input.value = ""
})


// remove button 

remove.addEventListener("click", (e)=>{
    e.preventDefault();

    const select = []

    for(i = 0 ; i< text.options.length; i++){

        select[i] = text.options[i].selected;
    }

    index = text.options.length

    while(index--){
        if(select[index]){
            text.remove(index)
        }
    }
})


//edit button

edit.addEventListener("click",(e)=>{
    e.preventDefault();

    let selectedIndex = text.selectedIndex;

    if (selectedIndex === -1) {
        alert("Please select an item to edit!");
        return;
    }

    input.value = text.options[selectedIndex].text;

    text.remove(selectedIndex);
});
