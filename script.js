var outer = document.querySelector('#outer');
outer.style.backgroundColor = 'lightblue';
console.log(outer.childNodes);
// there are fillers between the elements
outer.childNodes[0].textContent = 'Filler text node 1';