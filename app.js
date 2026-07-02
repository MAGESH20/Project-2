let bucketList = [];

function addItem() {
    const description = document.getElementById("description").value.trim();
    const category = document.getElementById("category").value;
    const targetDate = document.getElementById("target-date").value;

    if (!description) {
        alert("Please enter a description!");
        return;
    }

    const newItem = {
        id: Date.now(),
        description,
        category,
        targetDate,
        completed: false
    };

    bucketList.push(newItem);
    document.getElementById("description").value = "";
    document.getElementById("target-date").value = "";
    document.getElementById("category").value = "";

    renderList(bucketList);
    updateProgress();
}

function renderList(list) {
    const ul = document.getElementById("bucket list");
    ul.innerHTML = "";

    list.forEach(item => {
        const li = document.createElement("li");
        li.className = "p-4 border rounded-lg flex justify-between items-center";

        li.innerHTML = `
            <div>
                <p class="font-semibold">${item.description}</p>
                <p class="text-sm text-gray-500">Category: ${item.category} | Target: ${item.targetDate || "No date"}</p>
            </div>
            <div class="flex gap-2">
                <button onclick="toggleComplete(${item.id})" 
                    class="px-3 py-1 rounded-lg ${item.completed ? 'bg-green-500 text-white' : 'bg-gray-300'}">
                    ${item.completed ? 'Done' : 'Mark Done'}
                </button>
                <button onclick="deleteItem(${item.id})" 
                    class="px-3 py-1 rounded-lg bg-red-500 text-white">Delete</button>
            </div>
        `;

        ul.appendChild(li);
    });
}

function toggleComplete(id) {
    const item = bucketList.find(i => i.id === id);
    if (item) {
        item.completed = !item.completed;
    }
    renderList(bucketList);
    updateProgress();
}

function deleteItem(id) {
    bucketList = bucketList.filter(i => i.id !== id);
    renderList(bucketList);
    updateProgress();
}

function filterItem(category) {
    if (category === "All") {
        renderList(bucketList);
    } else {
        const filtered = bucketList.filter(i => i.category === category);
        renderList(filtered);
    }
}

function updateProgress() {
    const total = bucketList.length;
    const completed = bucketList.filter(i => i.completed).length;

    document.getElementById("total-count").textContent = total;
    document.getElementById("completed-count").textContent = completed;

    const progress = total === 0 ? 0 : (completed / total) * 100;
    document.getElementById("progress-bar").style.width = progress + "%";
}



    