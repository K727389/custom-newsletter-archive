const newsletterList = document.getElementById("newsletterList");

// Load all newsletters
async function loadNewsletters() {
    const response = await fetch("http://localhost:5000/newsletters");
    const newsletters = await response.json();

    newsletterList.innerHTML = "";

    newsletters.forEach(news => {
        newsletterList.innerHTML += `
            <li onclick="viewNewsletter('${news._id}')">
                📧 ${news.subject}
            </li>
        `;
    });
}

// View one newsletter
async function viewNewsletter(id) {
    const response = await fetch(
        `http://localhost:5000/newsletters/${id}`
    );

    const news = await response.json();

    document.getElementById("readSubject").innerText =
        news.subject;

    document.getElementById("readCategory").innerText =
        news.category;

    document.getElementById("readBody").innerText =
        news.body;

    document.getElementById("readDate").innerText =
        "Created: " +
        new Date(news.createdAt).toLocaleString();
}

// Save Newsletter
document.getElementById("saveBtn")
.addEventListener("click", async () => {

    const subject =
        document.getElementById("subject").value;

    const category =
        document.getElementById("category").value;

    const body =
        document.getElementById("body").value;

    if(!subject || !category || !body){
        alert("Please fill all fields!");
        return;
    }

    await fetch("http://localhost:5000/newsletters",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            subject,
            category,
            body
        })
    });

    document.getElementById("subject").value = "";
    document.getElementById("category").value = "";
    document.getElementById("body").value = "";

    loadNewsletters();
});

window.onload = loadNewsletters;