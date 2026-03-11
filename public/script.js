const result = document.getElementById('results');

async function insertDocument() {
    try {
        const insertedDoc = JSON.parse(document.getElementById('insertTxt').value);
        const response = await fetch('/insert', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(insertedDoc)
        });
        const data = await response.json();
        result.innerHTML = `<div style="color:white">Current Inserted Document: ${JSON.stringify(data)}</div>`;
    } catch(err) {
        result.innerHTML = `<div style="color:red">Error: ${err.message}</div>`;
    }
}

async function searchDocument(){
    try {
        const query = JSON.parse(document.getElementById('searchTxt').value);
        const response = await fetch('/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(query)
        });
        const data = await response.json();
        if (data.length === 0) result.innerHTML = '<div style="font-weight:bold;">No result found for this document.</div>';
        else result.innerHTML = data.map(d => `<div style="color:aqua">${JSON.stringify(d)}</div>`).join('');
    } catch(err){
        result.innerHTML = `<div style="color:red">Error: ${err.message}</div>`;
    }
}