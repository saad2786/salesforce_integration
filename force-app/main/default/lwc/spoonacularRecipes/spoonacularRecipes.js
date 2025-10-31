import { LightningElement, track, wire } from 'lwc';
import getRandomRecipe from '@salesforce/apex/spoonacularCtrl.getRandomRecipe';
import getRecipeByIngredients from '@salesforce/apex/spoonacularCtrl.getRecipeByIngredients';
import getRecipe from '@salesforce/apex/spoonacularCtrl.getRecipe';
export default class SpoonacularRecipes extends LightningElement {
    @track recipes = [{ id: 636138, title: "Brittle, Salted, Crunchy Almond Roca", image: "https://img.spoonacular.com/recipes/636138-312x231.jpg", isFetchedDetails: true, ingredients: [{ id: 1, name: 'BANANA' }, { id: 2, name: 'MANGO' }, { id: 3, name: 'APPLE' }], timeToPrepare: 45, isVeg: true, summary: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs might be a good recipe to expand your main course repertoire. One portion of this dish contains approximately <b>19g of protein </b>,  <b>20g of fat </b>, and a total of  <b>584 calories </b>. For  <b>$1.63 per serving </b>, this recipe  <b>covers 23% </b> of your daily requirements of vitamins and minerals. This recipe serves 2. It is brought to you by fullbellysisters.blogspot.com. 209 people were glad they tried this recipe. A mixture of scallions, salt and pepper, white wine, and a handful of other ingredients are all it takes to make this recipe so scrumptious. From preparation to the plate, this recipe takes approximately  <b>45 minutes </b>. All things considered, we decided this recipe  <b>deserves a spoonacular score of 83% </b>. This score is awesome. If you like this recipe, take a look at these similar recipes: <a href=\"https://spoonacular.com/recipes/cauliflower-gratin-with-garlic-breadcrumbs-318375\">Cauliflower Gratin with Garlic Breadcrumbs</a>, <a href=\"https://spoonacular.com/recipes/pasta-with-cauliflower-sausage-breadcrumbs-30437\"> Pasta With Cauliflower, Sausage, & Breadcrumbs </a>, and <a href=\"https://spoonacular.com/recipes/pasta-with-roasted-cauliflower-parsley-and-breadcrumbs-30738\"> Pasta With Roasted Cauliflower, Parsley, And Breadcrumbs </a>' }, { id: 632140, title: "Almond Horns", image: "https://img.spoonacular.com/recipes/632140-312x231.jpg" }, { id: 639167, title: "Chocolate Plums", image: "https://img.spoonacular.com/recipes/639167-312x231.jpg" }, { id: 632105, title: "Almond Cacao Nut Balls", image: "https://img.spoonacular.com/recipes/632105-312x231.jpg" }]
    @track ingredient = '';
    @track ingredients = ['Almond'];

    get ingredientsList() {
        return this.ingredients.join(',');
    }
    handleRemoveIngredient(event) {
        const ingredient = event.target.label
        this.ingredients = this.ingredients.filter(item => item != ingredient)
    }
    handleIngredient(event) {
        this.ingredient = event.target.value;
    }
    handleAddIngredient(event) {
        const keyVal = event.key
        if (keyVal == 'Enter') {
            this.ingredients.push(this.ingredient);
            this.ingredient = ''
        }
    }
    handleGetAllRecipes() {
        getRandomRecipe().then((data) => {
            console.log('Random Recipes List: ')
            console.log('OUTPUT : ', data);
            this.recipes = data.map(recipe => {
                return {
                    id: recipe.id,
                    title: recipe.title,
                    image: recipe.image
                }
            })
            console.log('OUTPUT : ', this.recipes);
        }).catch(error => {
            console.log(JSON.stringify(error))
        })
    }
    handleGetRecipeByIngredients() {
        getRecipeByIngredients({ ingredients: this.ingredients.join(',') }).then((data) => {
            const jsonData = JSON.parse(data)
            console.log(data)
            this.recipes = jsonData.map(item => {
                return {
                    id: item.id,
                    title: item.title,
                    image: item.image,
                    isFetchedDetails: false
                }
            })
            this.ingredients = []
            console.log("recipe" + JSON.stringify(this.recipes))
        }).catch(error => {
            console.log(JSON.stringify(error))
        })
    }
    handleGetRecipe(event) {
        const selectedId = event.detail.recipeId.toString();
        const isFetchedDetails = event.detail.isFetchedDetails
        console.log("isFetchedDetails: " + isFetchedDetails);
        if (isFetchedDetails) {
            this.recipes = this.recipes.map(item => {
                if (item.id == selectedId) {
                    item = { ...item, isOpen: true }
                }
                else {
                    item = { ...item, isOpen: false }
                }
                return item
            })
            return;
        }
        console.log("details" + JSON.stringify(selectedId));
        getRecipe({ recipeId: selectedId }).then((data) => {
            const jsonData = JSON.parse(data)
            const ingredients = jsonData?.extendedIngredients?.map(item => {
                return { id: item.id, name: item.name.toUpperCase(), quantity: jsonData.original }
            })
            const instructions = jsonData?.analyzedInstructions?.steps?.map(item => {
                return { id: item.number, name: item.steps }
            })
            console.log("instructions:" + instructions);
            this.recipes = this.recipes.map(item => {
                if (item.id == selectedId) {
                    item = { ...item, isFetchedDetails: true, isOpen: true, timeToPrepare: jsonData.readyInMinutes, isVeg: jsonData.vegetarian, ingredients, summary: jsonData.summary, instructions }
                }
                else {
                    item = { ...item, isOpen: false }
                }
                return item
            })
            console.log(JSON.stringify(this.recipes));

        }).catch(error => {
            console.log(JSON.stringify(error))
        })
    }
}