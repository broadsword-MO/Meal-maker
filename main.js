const menu = {
    courses: { appetizers: [], mains: [], desserts: [] },

    addDishToCourse: (courseName, dishName, dishPrice) => {
        const dish = { name: dishName, price: dishPrice };
        menu.courses[courseName].push(dish);
    },
    getRandomDishFromCourse: (courseName) => {
        const dishes = menu.courses[courseName];
        const randomIndex = Math.floor(Math.random() * dishes.length);
        return dishes[randomIndex];
    },
    generateRandomMeal: () => {
        const appetizer = menu.getRandomDishFromCourse('appetizers');
        const main = menu.getRandomDishFromCourse('mains');
        const dessert = menu.getRandomDishFromCourse('desserts');
        const total = (appetizer.price + main.price + dessert.price).toFixed(2);
        return `Appetizer: ${appetizer.name} $${appetizer.price}
Main: ${main.name} $${main.price}
Dessert: ${dessert.name} $${dessert.price}
Total $${total}`;
    },
};

menu.addDishToCourse('appetizers', 'wings', 5);
menu.addDishToCourse('appetizers', 'potato wedges', 6);
menu.addDishToCourse('appetizers', 'stuffed mushrooms', 7);

menu.addDishToCourse('mains', 'steak', 15);
menu.addDishToCourse('mains', 'shrimp', 12);
menu.addDishToCourse('mains', 'chicken', 10);

menu.addDishToCourse('desserts', 'ice cream', 2.5);
menu.addDishToCourse('desserts', 'pie', 3.5);
menu.addDishToCourse('desserts', 'cake', 1.5);

const meal = menu.generateRandomMeal();
console.log(meal);
