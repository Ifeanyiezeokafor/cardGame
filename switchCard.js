function toCircle(){
    document.querySelectorAll('div').forEach((gg)=>{
        gg.addEventListener('click', ()=>{
            if(gg.style.borderRadius=='50%'){
            gg.style.borderRadius='0%'
        }else{
            gg.style.borderRadius='50%'
            console.log(gg.style.borderRadius)
        }
        })
    })
}
/*to convert the square to circles and back to the square"*/
toCircle()