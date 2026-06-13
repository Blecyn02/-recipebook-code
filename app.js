// ==================================================
// Day 9: DOM Selection and Event Listeners
// ==================================================
 
// Step 1: Find the elements we need.
// document.getElementById looks for an element by its id attribute.
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');
 
// Step 2: Listen for a click on the hamburger button.
// When clicked, toggle the 'open' class on the nav.
hamburger.addEventListener('click', function() {
    nav.classList.toggle('open');
});
// ==================================================
Objects - OneRecipe
// ==================================================
 
// An object stores related data together as key: value pairs.
const singleRecipe = {
    id:           1,
    name:         'Jollof Rice',
    category:     'dinner',
    cuisine:      'Nigerian',
    emoji:        '🍚',
    ingredients:  ['2 cups rice', 'Tomato paste', 'Onions', 'Seasoning'],
    instructions: 'Fry tomato base, add stock, cook rice in sauce until tender.',
    isFavorite:   false
};
 
// Access any value using dot notation:
console.log(singleRecipe.name);           // 'Jollof Rice'
console.log(singleRecipe.ingredients[0]); // '2 cups rice'
console.log(singleRecipe.isFavorite);     // false
// ==================================================
// Step 1: Array of Recipes
// ==================================================
 
// Arrays hold multiple items in order, using square brackets [ ].
// We use 'let' because we will add and remove recipes later.
let recipes = [
    {
        id: 1, name: 'Jollof Rice', category: 'dinner',
        cuisine: 'Nigerian', emoji: '🍚',
        ingredients: ['2 cups rice','Tomato paste','Onions','Seasoning','Chicken stock'],
        instructions: 'Fry tomato base, add stock, cook rice in sauce.',
        isFavorite: false
    },
    {
        id: 2, name: 'Pancakes', category: 'breakfast',
        cuisine: 'International', emoji: '🥞',
        ingredients: ['Flour','Eggs','Milk','Sugar','Baking powder'],
        instructions: 'Mix ingridents. Whisk until smooth. Pour on hot pan. Flip and serve',
        isFavorite: false
    },
    {
        id: 3, name: 'Chicken stir fry', category: 'lunch',
        cuisine: 'Italian', emoji: '🍝',
        ingredients: ['200g pasta','Chicken breast','Bell peppers','Soy sauce','Garlic','Parmesan'],
        instructions: 'Cook pasta. Fry garlic and chicken,add sauce, add vegetables, add parmesan, toss.',
        isFavorite: true
    },
    {
        id: 4, name: 'Mango Smoothie', category: 'snack',
        cuisine: 'Tropical', emoji: '🥭',
        ingredients: ['2 mangoes','1 cup milk','Honey','Ice cubes'],
        instructions: 'Blend all until smooth. Serve cold.',
        isFavorite: false
    },
    {
        id: 5, name: 'Chocolate Cake', category: 'dessert',
        cuisine: 'American', emoji: '🎂',
        ingredients: ['Flour','Cocoa','Sugar','Eggs','Butter','Milk','Baking powder'],
        instructions: 'Mix ingredients, bake at 180C for 35 minutes.',
        isFavorite: false
    }
    {
        id:6, name: 'Fried rice, category: 'dinner'
        cuisine:'Nigerian', emoji: '🍚',
        ingredients: ['2 cupsRice','seasoning','vegetables','chicken','Butter','Oil','sausage'],
        instructions: 'Boil your rice, cook ur chicken in a seprate point and fry, Per boil ur rice with the stock,Fry your vegetables,mix ur rice and sauce in a pot, Serve hot.',
        isFavorite: false
    }
];
// Find the grid container once.
const recipeGrid = document.getElementById('recipeGrid');
 
function renderRecipes(recipesToShow) {
 
    if (recipesToShow.length === 0) {
        recipeGrid.innerHTML = `
            <div class='empty-state'>
                <div class='icon'>🍽</div>
                <p>No recipes found. Try adding one!</p>
            </div>
        `;
        return;
    }
 
    let html = '';
 
    recipesToShow.forEach(function(recipe) {
 
        const preview = recipe.ingredients.slice(0, 3)
            .map(ing => `<span style='font-size:0.8rem;color:#6B7280'>• ${ing}</span>`)
            .join('<br>');
 
        const heart    = recipe.isFavorite ? '❤' : '🤍';
        const favClass = recipe.isFavorite
                       ? 'btn-icon btn-favorite active'
                       : 'btn-icon btn-favorite';
 
        html += `
            <div class='card'>
                <div class='card-header'>${recipe.emoji || '🍽'}</div>
                <div class='card-body'>
                    <h3 class='card-title'>${recipe.name}</h3>
                    <span class='card-badge'>${recipe.category}</span>
                    <p class='card-cuisine'>Cuisine: ${recipe.cuisine}</p>
                    <div style='margin-top:8px'>${preview}</div>
                </div>
                <div class='card-actions'>
                    <button class='btn-icon btn-delete'
                            data-id='${recipe.id}'>🗑 Delete</button>
                    <button class='btn-icon btn-shopping'
                            data-id='${recipe.id}'>🛒 Shop</button>
                    <button class='${favClass}'
                            data-id='${recipe.id}'>${heart} Fav</button>
                </div>
            </div>
        `;
    });
 
    recipeGrid.innerHTML = html;
    attachCardEvents();  // We write this later
}
 
// Placeholder so the app does not crash yet
function attachCardEvents() {}
 
// Call the function immediately to show all recipes
renderRecipes(recipes);
// ==================================================
// : Form Handling — Add a new recipe
// ==================================================
 
const modalOverlay  = document.getElementById('modalOverlay');
const openFormBtn   = document.getElementById('openFormBtn');
const modalClose    = document.getElementById('modalClose');
const saveRecipeBtn = document.getElementById('saveRecipeBtn');
 
// Open modal
openFormBtn.addEventListener('click', function() {
    modalOverlay.classList.add('open');
});
 
// Close modal with X button
modalClose.addEventListener('click', function() {
    modalOverlay.classList.remove('open');
});
 
// Close modal by clicking the dark overlay behind it
modalOverlay.addEventListener('click', function(event) {
    if (event.target === modalOverlay) {
        modalOverlay.classList.remove('open');
    }
});
 
// Save the new recipe
saveRecipeBtn.addEventListener('click', function() {
 
    const name     = document.getElementById('recipeName').value.trim();
    const category = document.getElementById('recipeCategory').value;
    const cuisine  = document.getElementById('recipeCuisine').value.trim();
    const emoji    = document.getElementById('recipeEmoji').value.trim() || '🍽';
    const instruct = document.getElementById('recipeInstructions').value.trim();
 
    // Ingredients: textarea value → split by newline → remove empty lines
    const ingredients = document.getElementById('recipeIngredients').value
        .split('\n')
        .map(function(line) { return line.trim(); })
        .filter(Boolean);
 
    if (!name || ingredients.length === 0) {
        alert('Please enter a name and at least one ingredient.');
        return;
    }
 
    const newRecipe = {
        id:           Date.now(),
        name:         name,
        category:     category,
        cuisine:      cuisine || 'Not specified',
        emoji:        emoji,
        ingredients:  ingredients,
        instructions: instruct,
        isFavorite:   false
    };
 
    recipes.push(newRecipe);
    renderRecipes(recipes);
    modalOverlay.classList.remove('open');
    clearForm();
});
 
function clearForm() {
    document.getElementById('recipeName').value = '';
    document.getElementById('recipeCuisine').value = '';
    document.getElementById('recipeIngredients').value = '';
    document.getElementById('recipeInstructions').value = '';
    document.getElementById('recipeEmoji').value = '';
}
// ==================================================
//  Delete recipes using Array .filter()
// ==================================================
 
function attachCardEvents() {
 
    const deleteButtons = document.querySelectorAll('.btn-delete');
 
    deleteButtons.forEach(function(button) {
        button.addEventListener('click', function() {
 
            const id = Number(this.dataset.id);
 
            if (!confirm('Delete this recipe?')) return;
 
            // Filter OUT the recipe with this ID.
            // We keep all recipes where id does NOT match.
            recipes = recipes.filter(function(recipe) {
                return recipe.id !== id;
            });
 
            renderRecipes(recipes);
        });
    });
 
    document.querySelectorAll('.btn-favorite').forEach(function(btn) {
        btn.addEventListener('click', function() {
            toggleFavorite(Number(this.dataset.id));
        });
    });
    document.querySelectorAll('.btn-shopping').forEach(function(btn) {
        btn.addEventListener('click', function() {
            openShoppingList(Number(this.dataset.id));
        });
    });
}
 
// Placeholders — full versions coming soon
function toggleFavorite(id) {}
function openShoppingList(id) {}
// ==================================================
// Search — String methods + .filter()
// ==================================================
 
const searchInput = document.getElementById('searchInput');
 
// 'input' fires on every keystroke — gives us real-time filtering
searchInput.addEventListener('input', function() {
    applyFilters();
});
 
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = document.getElementById('categoryFilter').value;
 
    const filtered = recipes.filter(function(recipe) {
 
        const nameMatch    = recipe.name.toLowerCase().includes(searchTerm);
        const cuisineMatch = recipe.cuisine.toLowerCase().includes(searchTerm);
        const textMatch    = nameMatch || cuisineMatch;
 
        const catMatch = selectedCategory === 'all'
                      || recipe.category === selectedCategory;
 
        return textMatch && catMatch;
    });
 
    renderRecipes(filtered);
}
// ==================================================
//  Category Filter
// ==================================================
 
const categoryFilter = document.getElementById('categoryFilter');
 
categoryFilter.addEventListener('change', function() {
    applyFilters();   // Same function as the search — it handles both!
});
// ==================================================
//  Shopping List — .find(), .map(), .join()
// ==================================================
 
const shoppingPanel      = document.getElementById('shoppingPanel');
const shoppingItems      = document.getElementById('shoppingItems');
const closeShoppingPanel = document.getElementById('closeShoppingPanel');
 
closeShoppingPanel.addEventListener('click', function() {
    shoppingPanel.classList.remove('open');
});
 
function openShoppingList(recipeId) {
 
    // .find() returns the ONE recipe that matches the ID
    const recipe = recipes.find(function(r) {
        return r.id === recipeId;
    });
 
    if (!recipe) return;
 
    // .map() transforms each ingredient into an HTML string
    // .join('') merges the array into one big string
    const itemsHTML = recipe.ingredients
        .map(function(ingredient) {
            return `<div class='shopping-item'>🛒 ${ingredient}</div>`;
        })
        .join('');
 
    shoppingItems.innerHTML = `
        <p style='font-weight:600; color:#40916C; margin-bottom:16px'>
            ${recipe.emoji} ${recipe.name}
        </p>
        ${itemsHTML}
        <p style='margin-top:16px; color:#6B7280; font-size:0.85rem'>
            ${recipe.ingredients.length} items total
        </p>
    `;
 
    shoppingPanel.classList.add('open');
}
// ==================================================
//Step 1: LocalStorage
// ==================================================
 
function saveToStorage() {
    // JSON.stringify turns the recipes array into a JSON string
    localStorage.setItem('recipebookData', JSON.stringify(recipes));
}
 
function loadFromStorage() {
    const stored = localStorage.getItem('recipebookData');
    // If something was previously saved, use it
    if (stored !== null) {
        recipes = JSON.parse(stored);
    }
}
function toggleFavorite(recipeId) {
 
    const recipe = recipes.find(function(r) {
        return r.id === recipeId;
    });
 
    if (!recipe) return;
 
    // Flip the boolean: true → false, false → true
    recipe.isFavorite = !recipe.isFavorite;
 
    saveToStorage();
    renderRecipes(recipes);
}
// In the saveRecipeBtn handler, AFTER: recipes.push(newRecipe);
// ADD this line:
saveToStorage();
 
// In the deleteButton handler, AFTER: recipes = recipes.filter(...);
// ADD this line:
saveToStorage();
function init() {
    loadFromStorage();      // Load saved data first
    renderRecipes(recipes); // Then render whatever we have
}
 
init();  // Run when page loads
// ── 1. DOM REFERENCES ─────────────────────────────────────
consthamburger        = document.getElementById('hamburger');
constnav              = document.getElementById('nav');
constrecipeGrid       = document.getElementById('recipeGrid');
constmodalOverlay     = document.getElementById('modalOverlay');
constopenFormBtn      = document.getElementById('openFormBtn');
constmodalClose       = document.getElementById('modalClose');
constsaveRecipeBtn    = document.getElementById('saveRecipeBtn');
constsearchInput      = document.getElementById('searchInput');
constcategoryFilter   = document.getElementById('categoryFilter');
constshoppingPanel    = document.getElementById('shoppingPanel');
constshoppingItems    = document.getElementById('shoppingItems');
constcloseShoppingPanel = document.getElementById('closeShoppingPanel');
 
// ── 2. DATA ───────────────────────────────────────────────
let recipes = [
  {id:1,name:'Jollof Rice',category:'dinner',cuisine:'Nigerian',emoji:'🍚',
   ingredients:['2 cups rice','Tomato paste','Onions','Seasoning','Chicken stock'],
   instructions:'Fry tomato base, add stock, cook rice.',isFavorite:false},
  {id:2,name:'Avocado Toast',category:'breakfast',cuisine:'International',emoji:'🥑',
   ingredients:['2 slices bread','1 ripe avocado','Salt','Pepper','Lemon'],
   instructions:'Toast bread, mash avocado, spread.',isFavorite:false},
  {id:3,name:'Chicken Pasta',category:'dinner',cuisine:'Italian',emoji:'🍝',
   ingredients:['200g pasta','Chicken','Cream','Garlic','Parmesan'],
   instructions:'Cook pasta, fry garlic and chicken, add cream.',isFavorite:true},
  {id:4,name:'Mango Smoothie',category:'snack',cuisine:'Tropical',emoji:'🥭',
   ingredients:['2 mangoes','1 cup milk','Honey','Ice'],
   instructions:'Blend all until smooth.',isFavorite:false},
  {id:5,name:'Chocolate Cake',category:'dessert',cuisine:'American',emoji:'🎂',
   ingredients:['Flour','Cocoa','Sugar','Eggs','Butter','Milk','Baking powder'],
   instructions:'Mix, bake at 180C for 35 min.',isFavorite:false}
    {id:5,name:'Fried Rice',category:'dinner',cuisine:'Nigerian',emoji:'🍚',
        ingredients: ['2 cupsRice','seasoning','vegetables','chicken','Butter','Oil','sausage'],
        instructions: 'Boil your rice, cook ur chicken in a seprate point and fry, Per boil ur rice with the stock,Fry your vegetables,mix ur rice and sauce in a pot, Serve hot.',isfavourite:false
    }
];
 
// ── 3. LOCALSTORAGE ──────────────────────────────────────
function saveToStorage() { localStorage.setItem('recipebookData', JSON.stringify(recipes)); }
function loadFromStorage() {
    const s = localStorage.getItem('recipebookData');
    if (s !== null) recipes = JSON.parse(s);
}
 
// ── 4. RENDER ────────────────────────────────────────────
function renderRecipes(list) {
    if (list.length === 0) {
        recipeGrid.innerHTML = `<div class='empty-state'><div class='icon'>🍽</div><p>No recipes found.</p></div>`;
        return;
    }
    let html = '';
    list.forEach(function(r) {
        const preview = r.ingredients.slice(0,3).map(i=>`<span style='font-size:.8rem;color:#6B7280'>• ${i}</span>`).join('<br>');
        const heart = r.isFavorite ? '❤' : '🤍';
        const fc = r.isFavorite ? 'btn-icon btn-favorite active' : 'btn-icon btn-favorite';
        html += `<div class='card'><div class='card-header'>${r.emoji||'🍽'}</div>
            <div class='card-body'><h3 class='card-title'>${r.name}</h3>
            <span class='card-badge'>${r.category}</span>
            <p class='card-cuisine'>Cuisine: ${r.cuisine}</p>
            <div style='margin-top:8px'>${preview}</div></div>
            <div class='card-actions'>
            <button class='btn-icon btn-delete' data-id='${r.id}'>🗑 Delete</button>
            <button class='btn-icon btn-shopping' data-id='${r.id}'>🛒 Shop</button>
            <button class='${fc}' data-id='${r.id}'>${heart} Fav</button>
            </div></div>`;
    });
    recipeGrid.innerHTML = html;
    attachCardEvents();
}
 
// ── 5. CARD EVENTS ───────────────────────────────────────
function attachCardEvents() {
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!confirm('Delete?')) return;
            recipes = recipes.filter(r => r.id !== Number(this.dataset.id));
            saveToStorage(); renderRecipes(recipes);
        });
    });
    document.querySelectorAll('.btn-favorite').forEach(btn => {
        btn.addEventListener('click', function() { toggleFavorite(Number(this.dataset.id)); });
    });
    document.querySelectorAll('.btn-shopping').forEach(btn => {
        btn.addEventListener('click', function() { openShoppingList(Number(this.dataset.id)); });
    });
}
 
// ── 6. HAMBURGER ────────────────────────────────────────
hamburger.addEventListener('click', () => nav.classList.toggle('open'));
 
// ── 7. MODAL ────────────────────────────────────────────
openFormBtn.addEventListener('click', () => modalOverlay.classList.add('open'));
modalClose.addEventListener('click', () => modalOverlay.classList.remove('open'));
modalOverlay.addEventListener('click', e => { if(e.target===modalOverlay) modalOverlay.classList.remove('open'); });
 
saveRecipeBtn.addEventListener('click', function() {
    const name = document.getElementById('recipeName').value.trim();
    const ingredients = document.getElementById('recipeIngredients').value.split('\n').map(l=>l.trim()).filter(Boolean);
    if (!name || !ingredients.length) { alert('Enter name and ingredients.'); return; }
    recipes.push({ id:Date.now(), name,
        category:document.getElementById('recipeCategory').value,
        cuisine:document.getElementById('recipeCuisine').value.trim()||'Not specified',
        emoji:document.getElementById('recipeEmoji').value.trim()||'🍽',
        ingredients, instructions:document.getElementById('recipeInstructions').value.trim(),
        isFavorite:false });
    saveToStorage(); renderRecipes(recipes);
    modalOverlay.classList.remove('open');
    ['recipeName','recipeCuisine','recipeIngredients','recipeInstructions','recipeEmoji']
        .forEach(id => document.getElementById(id).value='');
});
 
// ── 8. SEARCH & FILTER ──────────────────────────────────
function applyFilters() {
    const s = searchInput.value.toLowerCase().trim();
    const c = categoryFilter.value;
    renderRecipes(recipes.filter(r =>
        (r.name.toLowerCase().includes(s) || r.cuisine.toLowerCase().includes(s))
        && (c==='all' || r.category===c)
    ));
}
searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
 
// ── 9. SHOPPING LIST ────────────────────────────────────
closeShoppingPanel.addEventListener('click', () => shoppingPanel.classList.remove('open'));
function openShoppingList(id) {
    const r = recipes.find(recipe => recipe.id === id);
    if (!r) return;
    shoppingItems.innerHTML = `<p style='font-weight:600;color:#40916C;margin-bottom:16px'>${r.emoji} ${r.name}</p>
        ${r.ingredients.map(i=>`<div class='shopping-item'>🛒 ${i}</div>`).join('')}
        <p style='margin-top:16px;color:#6B7280;font-size:.85rem'>${r.ingredients.length} items</p>`;
    shoppingPanel.classList.add('open');
}
 
// ── 10. FAVORITE TOGGLE ─────────────────────────────────
function toggleFavorite(id) {
    const r = recipes.find(recipe => recipe.id === id);
    if (r) { r.isFavorite = !r.isFavorite; saveToStorage(); renderRecipes(recipes); }
}
 
// ── 11. INIT ────────────────────────────────────────────
function init() { loadFromStorage(); renderRecipes(recipes); }
init();

