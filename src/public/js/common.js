function debounce(func, delay){
    let timer;
    return (...args) => {
        const context = this;
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(context, args), delay);
    };
};


if(document.querySelector(".addcar")){
     document.querySelector(".addcar").addEventListener("submit",async function(e){
     e.preventDefault();

     const name=this.car.value.trim();
     const type=this.type.value.trim();
     const price=this.price.valueAsNumber;
     const brand=this.brand.value.trim();

     const car={name:name, type:type, price:price, brand:brand};

     const req=await fetch("/api/addcar",{
          method:"POST",
          headers: { "Content-Type": "application/json" },
          body:JSON.stringify(car)
     });
     const res= await req.json();

     if(res.status=="success"){ this.err.textContent="Car Added" }
     else{ this.err.textContent=res.status }
});
}



document.querySelector("header form input").addEventListener("input",debounce(async function(e){
     
     document.querySelector("#cars").innerHTML="";
     document.querySelector(".nocar").innerHTML="";
     const query=document.querySelector("header form input").value.trim();

          const req=await fetch(`/api/search?car=${query}`);
          const res=await req.json();
          
          if(res[0].error){
                document.querySelector(".nocar").innerHTML="no car found";
          }
          else{
               res.forEach((elem)=>{
                    document.querySelector("#cars").innerHTML+=`<option>${elem.name}</option>`
               });
          }

},500));


document.querySelector("header form").addEventListener("submit",function(e){
     if( document.querySelector(".nocar").textContent=="no car found"){
          e.preventDefault();
     }
});