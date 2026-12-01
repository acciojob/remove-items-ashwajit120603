//your JS code here. If required.
let select=document.getElementById("colorSelect");


let btn=document.querySelector('input[type=button]');
	btn.addEventListner("click",removeElement);
function removeElement(){
	select.remove(select.selectedIndex);
}