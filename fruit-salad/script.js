const fruitForm = document.querySelector("#inputSection form");
const fruitList = document.querySelector("#fruitSection ul");
const fruitNutrition = document.querySelector("#nutritionSection p");
const createForm = document.querySelector('#create-form')
const deleteForm = document.querySelector("#delete-form")
const updateForm = document.querySelector("#update-form")

let cal = 0;

createForm.addEventListener('submit', createNewFruit)
fruitForm.addEventListener("submit", extractFruit);
deleteForm.addEventListener('submit', deleteFruit)
updateForm.addEventListener('submit', updateFruit)

function extractFruit(e) {
    e.preventDefault();
    fetchFruitData(e.target.fruitInput.value);
    e.target.fruitInput.value = "";
}

async function fetchFruitData(fruit) {
    try {
        const respData = await fetch(`https://fruity-api-81dh.onrender.com/fruits/${fruit}`);

        if (respData.ok) {
            const data = await respData.json();
            addFruit(data);
        } else {
            throw "Something has gone wrong with the API requests";
        }
    } catch (e) {
        console.log(e);
    }
}

function addFruit(fruit) {
    const li = document.createElement("li");
    li.classList.add('fruits');
    li.textContent = fruit.name

    li.addEventListener("click", (e) => {
        cal -= fruit.nutritions.calories;
        e.target.remove();
        fruitNutrition.textContent = "Total Calories: " + cal;
    }, { once: true });
    fruitList.appendChild(li);

    cal += fruit.nutritions.calories;
    fruitNutrition.textContent = "Total Calories: " + cal;
}

async function createNewFruit(e) {
    e.preventDefault()

    const data = {name: e.target.newFruitInput.value}
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    }
    const response = await fetch(`https://fruity-api-81dh.onrender.com/fruits/`, options)
    let messageStatus = document.querySelector('#message')

    if (response.status === 201) {
        e.target.newFruitInput.value = ''
        messageStatus.textContent = "Fruit successfully created"
        setTimeout(() => {
            messageStatus.textContent = ""
        }, 4000)

    } else {
        e.target.newFruitInput.value = ''
        messageStatus.textContent = "The fruit already exists, please enter another fruit"
        setTimeout(() => {
            messageStatus.textContent = ""
        }, 4000)

    }

}

async function deleteFruit(e) {
    e.preventDefault()
    
    const data = {name: e.target.deleteFruit.value}

    const options = {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    }

    const response = await fetch(`https://fruity-api-81dh.onrender.com/fruits/${data.name}`, options)
    let messageStatus = document.querySelector('#delete-message')

    if (response.status === 204) {
        e.target.deleteFruit.value = ''
        messageStatus.textContent = "Fruit successfully deleted"
        setTimeout(() => {
            messageStatus.textContent = ""
        }, 4000)

    } else {
        e.target.deleteFruit.value = ''
        messageStatus.textContent = "The fruit doesn't exist"
        setTimeout(() => {
            messageStatus.textContent = ""
        }, 4000)

    }

}

async function updateFruit(e) {
    console.log('hit');
    e.preventDefault()

    data1 = {name: e.target.oldFruit.value}
    data2 = {name: e.target.updatedFruit.value}

    const options = {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data2)
    }

    const response = await fetch(`https://fruity-api-81dh.onrender.com/fruits/${data1.name}`, options)
    let messageStatus = document.querySelector('#update-message')

    if (response.status === 200) {
        e.target.oldFruit.value = ''
        e.target.updatedFruit.value = ''
        messageStatus.textContent = "Fruit name successfully updated"
        setTimeout(() => {
            messageStatus.textContent = ""
        }, 4000)

    } else {
        e.target.oldFruit.value = ''
        e.target.updatedFruit.value = ''
        messageStatus.textContent = "The Fruit could not be changed or fruit does not exist"
        setTimeout(() => {
            messageStatus.textContent = ""
        }, 4000)

    }
}