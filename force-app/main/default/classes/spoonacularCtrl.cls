@RestResource(urlMapping='/')
global class spoonacularCtrl {
    private static final String SPOONACULAR_API = 'https://api.spoonacular.com';
    private static final String API_KEY = 'a93815b0436840d692c726fcd1235fcc';
    @AuraEnabled(cacheable=true)
    public static String getRandomRecipe(){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        HttpResponse response = new HttpResponse();
        request.setEndpoint(SPOONACULAR_API+'/recipes/random?apiKey='+API_KEY);
        request.setMethod('GET');
        response = http.send(request);
        
        System.debug('Status Code: '+ response.getStatusCode());
        if(response.getStatusCode() == 200){
            return response.getBody();
        }
        return '';
    }
    @AuraEnabled(cacheable=true)
    public static String getRecipe(String recipeId){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        HttpResponse response = new HttpResponse();
        request.setEndpoint(SPOONACULAR_API+'/recipes/'+recipeId+'/information?apiKey='+API_KEY);
        request.setMethod('GET');
        response = http.send(request);
        
        System.debug('Status Code: '+ response.getStatusCode());
        if(response.getStatusCode() == 200){
            return response.getBody();
        }
        return '';
    }
    @AuraEnabled(cacheable=true)
    public static String getRecipeByIngredients(String ingredients){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        HttpResponse response = new HttpResponse();
        request.setEndpoint(SPOONACULAR_API+'/recipes/findByIngredients?apiKey='+API_KEY+'&ingredients='+ingredients);
        request.setMethod('GET');
        response = http.send(request);
        
        System.debug('Status Code: '+ response.getStatusCode());
        if(response.getStatusCode() == 200){
            return response.getBody();
        }
        return '';
    }
}