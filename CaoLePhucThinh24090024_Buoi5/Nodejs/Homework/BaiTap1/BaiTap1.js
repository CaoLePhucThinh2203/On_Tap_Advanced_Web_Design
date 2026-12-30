async function fetchFoodData() {
    try {
        const response = await fetch('https://api.sampleapis.com/coffee/hot');

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const foodData = await response.json();

        foodData.forEach(({ id, title, description, ingredients }) => {
            console.log(`ID: ${id}`);
            console.log(`Name: ${title}`);
            console.log(`Description: ${description}`);
            console.log(`Ingredients: ${ingredients.join(', ')}`);
            console.log('-----------------------------');
        });
    } catch (error) {
        console.error('Error fetching food data:', error);
    }
}

fetchFoodData();