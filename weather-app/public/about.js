async function addUserNotesToDataBase() {
    await fetch('/usernotes', {
        method: 'POST',
        body: JSON.stringify({
            name: `${document.getElementById('name').value}`,
            comment: `${document.getElementById('questionsConcerns').value}`,
        }),
        headers: {
            'Content-type': 'application/json'
        }
    }).then((result) => result.json());
}