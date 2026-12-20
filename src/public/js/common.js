
if(document.querySelector(".addcar")){
     document.querySelector(".addcar").addEventListener("submit",async function(e){
     e.preventDefault();

     const name=this.car.value.trim();
     const type=this.type.value.trim();
     const price=this.price.valueAsNumber;

     const car={name:name, type:type, price:price};

     const req=await fetch("/api/addcar",{
          method:"POST",
          headers: { "Content-Type": "application/json" },
          body:JSON.stringify(car)
     });
     const res= await req.json();

     if(res.status=="success"){ this.err.textContent="Car Added" }
     else{ this.err.textContent="Car name already added" }
});
}