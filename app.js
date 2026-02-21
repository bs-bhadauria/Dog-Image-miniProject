let url = "https://dog.ceo/api/breeds/image/random";
const btn = document.querySelector("#btn");
const dogImg = document.querySelector("#dogImg");


const getDogData = async() =>{
    console.log("Getting data......");
    let response = await fetch(url); //Here, fetching url return promise, and we know a promise is an Object.So, reponse is an object.
    console.log(response, response.status); //JSON Format data
    let data = await response.json();
    console.log(data); //Clearing in Console, data is of the form of an object containing keys like message, status etc. if you want to access and print these keys then see below :
    console.log(data.message); // We got an image link, by clicking it you see an image of dog.

//     btn.addEventListener("click",()=>{
//     dogImg.src = data.message;
// })
    
        dogImg.src = data.message; //Mene yahan par keval link assign ki hai src ko.And mene eventListener ko button ke lagakar getFacts() function ko call karne ke liye use kiya hai.
}

getDogData(); // Mene yaha ise isliye call kiya hai kyoki, mein chahta tha ki click karne se pahle meaning getFacts() ko invoke karne se pahle ek picture available rahe kyoki before invoking getFacts(), ek empty and crashed picture aa rahi thi.
btn.addEventListener("click", getDogData); // As the button is clicked, the getFacts() function gets invoked and then link is assigned to 'src' attribute of image element, image gets visible on screen.