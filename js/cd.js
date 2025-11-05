document.querySelector('#frmCD').addEventListener('submit', (e) => {
    e.preventDefault();
    const cdList = document.createDocumentFragment();

    const inputAuthor = document.querySelector("#txtAuthor");
    const inputTitle = document.querySelector("#txtTitle");
    const inputYear = document.querySelector("#txtYear");
    const add = document.querySelector("#addBtn");

    const author = inputAuthor.value;
    const title = inputTitle.value;
    const year = inputYear.value;

    const CD = document.querySelector('#cd_row_template').content.cloneNode(true);

    CD.querySelector('#author').innerText = author;
    CD.querySelector('#title').innerText = title;
    CD.querySelector('#year').innerText = year;

    CD.querySelector('#deleteBtn').addEventListener('click', (e) => {
        e.target.closest("tr").remove();
    })

    cdList.appendChild(CD);
    document.querySelector('#cdTable').append(cdList);

    document.querySelector('#frmCD').reset();
});





