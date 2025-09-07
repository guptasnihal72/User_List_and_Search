let userContainer = document.querySelector(".userContainer");
let seachInput = document.querySelector("#seachInput");

const users = [
  {
    profileUrl:
      "https://i.pinimg.com/564x/73/f7/88/73f78890ee4fec58ba6b7e8f38a7a493.jpg",
    name: "Pankaj Tripathi",
    email: "PankajTripathi72@mirzapur.com",
  },
  {
    profileUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHlMMFH-yLVv5sF-h_1sivpxQfVoEZ7voJqg&s",
    name: "Munna Tripathi",
    email: "MunnaTripathi@mirzapur.com",
  },
  {
    profileUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs5wL3cg-rgjlyWDtiMNi14NOhO9onRfmo8A&s",
    name: "Guddu Bhaiya",
    email: "Guddubhaiya@gmail.com",
  },
  {
    profileUrl:
      "https://www.morningnewsindia.com/wp-content/uploads/2024/06/beena-tripathi-3.webp",
    name: "Beena Tripathi",
    email: "Beenatripathi@Pankaj.com",
  },
  {
    profileUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdrQh8sR7g9fJykPHH6kkdpXqC0ituD9KJKA&s",
    name: "Golu Gupta",
    email: "Golugupta@guddubhiya.com",
  },
  {
    profileUrl:
      "https://img.naidunia.com/webstories/76326/maqbool-of-mirzapur-pic-1704791901.jpeg",
    name: "Maqbool ",
    email: "Maqbool@pankaj.con",
  },
  {
    profileUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj5dOmMGZugvIrNk3IkNBKPF8S1skBAjv9CQ&s",
    name: "Bablu Pandit",
    email: "Bablupandit@gmail.com",
  },
  {
    profileUrl:
      "https://t4.ftcdn.net/jpg/04/18/30/29/360_F_418302958_ewIJmWge5M6gT5yLWFMansCcuIHwxiKS.jpg",
    name: "Guddu Bhaiya",
    email: "panjamiraja@Tripati.com",
  },
];



function renderUsers(arr){
  userContainer.innerHTML = ''
  arr.map(function (obj) {
  let { profileUrl, name, email } = obj;

  let divElem = document.createElement("div");
  divElem.className = "userItem";
  divElem.innerHTML = `
     <div class="userItem">
                <a href="${profileUrl}" target="_blank"><img src="${profileUrl}" alt="error loading image" width="30px" height="30px"></a>
                <div>
                    <h4>${name}</h4>
                    <p>${email}</p>
                </div>
            </div>
            `
           
  userContainer.append(divElem);
});

}
renderUsers(users);

function handleSearch(e) {
  let seachValue = e.target.value;
  let filteredUseres = users.filter((obj) => {
    return (
      obj.name.toLocaleLowerCase().includes(seachValue.toLocaleLowerCase()) ||
      obj.email.toLocaleLowerCase().includes(seachValue.toLocaleLowerCase())
  );
  });
  renderUsers(filteredUseres)
}

seachInput.addEventListener("input", handleSearch);
