async function fetchUserData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const userData = await response.json();

        userData.forEach(({ name, email }) => {
            document.getElementById('user-list').innerHTML += `
                <div class="card">
                    <h2>${name}</h2>
                    <p>Email: ${email}</p>
                </div>
            `;
        });
    } catch (error) {
        console.error('Error fetching user data:', error);
    }
}

fetchUserData();