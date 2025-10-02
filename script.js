const buttons=document.querySelectorAll('.button');
const body=document.querySelector('body');
buttons.forEach(function (button){
    button.addEventListener('click',(e)=>{
        if(e.target.id==='grey'){
            body.style.backgroundColor=e.target.id;
        }
        else  if(e.target.id==='beige'){
            body.style.backgroundColor=e.target.id;
        }
        else  if(e.target.id==='crimson'){
            body.style.backgroundColor="rgb(220,20,60)";
        }
        else  if(e.target.id==='blue'){
            body.style.backgroundColor="rgb(115, 115, 224)";
        }
        else  if(e.target.id==='yellow'){
            body.style.backgroundColor="rgb(224, 224, 115)";
        }
        else  if(e.target.id==='purple'){
            body.style.backgroundColor=e.target.id;
        }
        else if(e.target.id==='orange'){
            body.style.backgroundColor="rgba(183, 75, 13, 1)";
        }
        else if(e.target.id==='pink'){
            body.style.backgroundColor=e.target.id;
        }
        else if(e.target.id==='cyan'){
            body.style.backgroundColor="rgba(13, 183, 177, 1)";
        }
        else{
            body.style.backgroundColor='rgba(233, 219, 216, 1)';

        }


    ////const color=button.getAttribute('data-color');
    //.body.style.backgroundColor=color;
})
});