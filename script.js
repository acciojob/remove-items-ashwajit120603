//your JS code here. If required.
let select=document.getElementById("colorSelect");


let btn=document.querySelector("input");
	
btn.onclick=function removeElement(){
	let index=select.selectedIndex;
	select.options[index]=null;
}