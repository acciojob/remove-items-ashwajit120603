//your JS code here. If required.
let select=document.getElementById("colorSelect");


let btn=document.querySelector("input");
	
btn.onClick=function removeElement(){
	select.remove(select.selectedIndex);
}