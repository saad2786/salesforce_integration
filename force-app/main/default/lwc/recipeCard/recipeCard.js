import { LightningElement, api } from 'lwc';

export default class RecipeCard extends LightningElement {
    @api recipe = {};
    showMoreSummary = false;
    get getSummary() {
        return this.showMoreSummary ? this.recipe.summary : this.recipe.summary.slice(0, 100)
    }
    get getShowMoreText() {
        return this.showMoreSummary ? 'show less' : '...show more'
    }
    handleShowMore() {
        this.showMoreSummary = !this.showMoreSummary;
    }
    handleGetRecipe() {
        console.log(JSON.stringify(this.recipe));
        const recipeSelected = new CustomEvent('fetch', {
            detail: { recipeId: this.recipe?.id, isFetchedDetails: this.recipe.isFetchedDetails }
        });
        this.dispatchEvent(recipeSelected);
    }
}