// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let friendsArray = [];

// Función que valida el nombre del amigo
const validateFriend = (name) => {
  const trimName = name.trim(); 
  const regex =
    /^([A-Za-zÑñÁáÉéÍíÓóÚú]+['-]{0,1}[A-Za-zÑñÁáÉéÍíÓóÚú]+)(\s+([A-Za-zÑñÁáÉéÍíÓóÚú]+['-]{0,1}[A-Za-zÑñÁáÉéÍíÓóÚú]+))*$/;
  return regex.test(trimName);
};

// Añade el nombre de un amigo
const addFriend = () => {
  const friendInput = document.getElementById("amigo");

  if (validateFriend(friendInput.value)) {
    friendsArray.push(friendInput.value.trim());
    friendInput.value = "";
    renderList();
  } else {
    alert("Por favor, inserte un nombre valido");
    friendInput.value = "";
  }
};

// Lee la lista de amigos
const renderList = () => {
  const friendList = document.getElementById("listaAmigos");
  friendList.innerHTML = "";
  friendsArray.forEach((el, index) => {
    const friend = document.createElement("li");
    friend.className = "friendItem";
    friend.id = index;
    friend.innerHTML = `
        ${el} 
        <button id='update-${el}' class='friend-button' onclick='updateFriend(${index})'>📋</button>
        <button id='delete-${el}' class='friend-button' onclick='deleteFriend(${index})'>❌</button>  
        `;
    friendList.appendChild(friend);
  });
};

// Function that removes a friend from the array and re-renders the list
const deleteFriend = (index) => {
  friendsArray.splice(index, 1);
  renderList();
};

// Function that updates a friend's name in the array after validating it
const updateArray = (index) => {
  const updateInput = document.getElementById("inputUpdate");
  if (validateFriend(updateInput.value)) {
    friendsArray[index] = updateInput.value;
    renderList();
  } else {
    alert("Por favor, inserte un nombre valido");
    updateInput.value = "";
  }
};

const updateFriend = (index) => {
  const listItem = document.getElementById(index);
  onlyOneUpdate();
  listItem.innerHTML = `
    <input type="text" id="inputUpdate" class="update-input" placeholder="Actualiza el nombre" required maxlength="15">
    <button class='update-button' onclick='updateArray(${index})'>✔</button>
    `;
};

const onlyOneUpdate = () => {
  friendsArray.forEach((el) => {
    const button = document.getElementById(`update-${el}`);
    if (button) {
      button.remove();
    }
  });
};

const drawFriend = () => {
  if (friendsArray.length === 0) {
    alert("No hay amigos para sortear.");
    return;
  }

  const randomIndex = Math.floor(Math.random() * friendsArray.length);
  const randomFriend = friendsArray[randomIndex];

  const friendList = document.getElementById("listaAmigos");
  if (friendList) friendList.remove();

  const drawButton = document.getElementById('drawFriend');
  if(drawButton) drawButton.remove()

  const winnerContainer = document.getElementById("winnerContainer");
  const winnerName = document.getElementById("winnerName");

  winnerName.textContent = randomFriend;
  winnerContainer.classList.remove("hidden");

  winnerContainer.innerHTML += `
        <button id="resetButton" class="reset-button" onclick="resetAll()">Reiniciar</button>
    `;
};

const resetAll = () => {
  location.reload();
};
