let arr = [
  {
    dp: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    story:
      "https://images.unsplash.com/photo-1706822592725-7e095b68b625?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW9kZWwlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
  },
  {
    dp: "https://media.istockphoto.com/id/877114732/photo/man-wearing-virtual-reality-glasses-at-music-festival.webp?a=1&s=612x612&w=0&k=20&c=F4qdHwnSNjgX2nBiEcmcy3tH1R7g8_DchlyEC3x9_8s=",
    story:
      "https://media.istockphoto.com/id/1472078094/photo/man-wearing-virtual-reality-headset-with-city-lights-in-the-background.webp?a=1&s=612x612&w=0&k=20&c=ZfAZgUl88UEUWV7MdAoOCYheHjCQNMUeLPElAc-cvbo=",
  },
  {
    dp: "https://images.unsplash.com/photo-1533115621718-d8d815de0295?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
    story:
      "https://media.istockphoto.com/id/1046634768/photo/rear-view-of-a-backpacker-walking-on-footpath-in-forest.webp?a=1&s=612x612&w=0&k=20&c=cusZyRoXh0KHhg3sv0YIsYQdVGvbTLDVWzOBAFTRV5E=",
  },
  {
    dp: "https://plus.unsplash.com/premium_photo-1664299669374-f5172454de53?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:
      "https://plus.unsplash.com/premium_photo-1664299665565-f4268f2f9ad5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wyfHx8ZW58MHx8fHx8",
  },
  {
    dp: "https://plus.unsplash.com/premium_photo-1667516655747-4d27a8f68317?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D",
    story:
      "https://plus.unsplash.com/premium_photo-1661962782069-acc242248f4f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8",
  },
];
let story = document.querySelector('#story')

let clutter = ""
arr.forEach(function(value,va){
  clutter += `  <div class="story">
                    <img id="${va}" src="${value.dp}" alt="">
                </div>`

})



story.innerHTML = clutter

story.addEventListener('click',function(dets){
  let values = arr[dets.target.id].story
  
  document.querySelector("#full-screen").style.display = "block";
  document.querySelector("#full-screen").style.borderRadius = '1rem'
  document.querySelector("#full-screen").style.backgroundImage = `url(${values})`;
  
 
  
let button = document.querySelector("button");

button.addEventListener("click", function () {
  document.querySelector("#full-screen").style.display = "none";
});


  
  setTimeout(function(){
    
    document.querySelector("#full-screen").style.display = "none";
  },15000)
  
})



