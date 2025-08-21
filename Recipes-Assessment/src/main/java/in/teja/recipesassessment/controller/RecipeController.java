//
//package in.teja.recipesassessment.controller;
//
//import in.teja.recipesassessment.entity.Recipe;
//import in.teja.recipesassessment.repository.RecipeRepository;
//import org.springframework.data.domain.*;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//import java.util.stream.Collectors;
//@CrossOrigin(origins = "http://localhost:5173")
//@RestController
//@RequestMapping("/api/recipes")
//public class RecipeController {
//
//    private final RecipeRepository recipeRepo;
//
//    public RecipeController(RecipeRepository recipeRepo) {
//        this.recipeRepo = recipeRepo;
//    }
//
//    // 1️⃣ Paginated + Sorted Recipes
//    @GetMapping
//    public Page<Recipe> getRecipes(
//            @RequestParam(defaultValue = "1") int page,
//            @RequestParam(defaultValue = "10") int limit) {
//
//        Pageable pageable = PageRequest.of(page - 1, limit, Sort.by("rating").descending());
//        return recipeRepo.findAll(pageable);
//    }
//
//    // 2️⃣ Search Recipes
//    @GetMapping("/search")
//    public List<Recipe> searchRecipes(
//            @RequestParam(required = false) String title,
//            @RequestParam(required = false) String cuisine,
//            @RequestParam(required = false) Double rating,
//            @RequestParam(required = false) Integer totalTime,
//            @RequestParam(required = false) String calories // e.g., "<=400"
//    ) {
//        return recipeRepo.findAll().stream()
//                .filter(r -> title == null || r.getTitle().toLowerCase().contains(title.toLowerCase()))
//                .filter(r -> cuisine == null || r.getCuisine().equalsIgnoreCase(cuisine))
//                .filter(r -> rating == null || (r.getRating() != null && r.getRating() >= rating))
//                .filter(r -> totalTime == null || (r.getTotalTime() != null && r.getTotalTime() <= totalTime))
//                .filter(r -> {
//                    if (calories == null || r.getNutrients() == null) return true;
//                    try {
//                        String calStr = r.getNutrients()
//                                .replaceAll("[^0-9]", ""); // remove units like "kcal"
//                        int calVal = Integer.parseInt(calStr);
//                        if (calories.startsWith("<=")) return calVal <= Integer.parseInt(calories.substring(2));
//                        if (calories.startsWith(">=")) return calVal >= Integer.parseInt(calories.substring(2));
//                        if (calories.startsWith("<")) return calVal < Integer.parseInt(calories.substring(1));
//                        if (calories.startsWith(">")) return calVal > Integer.parseInt(calories.substring(1));
//                        return calVal == Integer.parseInt(calories);
//                    } catch (Exception e) {
//                        return true;
//                    }
//                })
//                .collect(Collectors.toList());
//    }
//}
//






package in.teja.recipesassessment.controller;

import in.teja.recipesassessment.entity.Recipe;
import in.teja.recipesassessment.repository.RecipeRepository;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/recipes")
public class RecipeController {

    private final RecipeRepository recipeRepo;

    public RecipeController(RecipeRepository recipeRepo) {
        this.recipeRepo = recipeRepo;
    }

    // 1️⃣ Paginated + Sorted Recipes
    @GetMapping
    public Page<Recipe> getRecipes(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int limit) {

        Pageable pageable = PageRequest.of(page - 1, limit, Sort.by("rating").descending());
        return recipeRepo.findAll(pageable);
    }

    // 2️⃣ Search Recipes with case-insensitive, partial match for cuisine and pagination support
    @GetMapping("/search")
    public Page<Recipe> searchRecipes(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String cuisine,
            @RequestParam(required = false) Double rating,
            @RequestParam(required = false) Integer totalTime,
            @RequestParam(required = false) String calories, // e.g., "<=400"
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int limit) {

        // Fetch all recipes (you might want to optimize this with DB query / specs)
        List<Recipe> filtered = recipeRepo.findAll().stream()
                .filter(r -> title == null || r.getTitle().toLowerCase().contains(title.toLowerCase()))
                .filter(r -> cuisine == null || r.getCuisine().toLowerCase().contains(cuisine.toLowerCase()))
                .filter(r -> rating == null || (r.getRating() != null && r.getRating() >= rating))
                .filter(r -> totalTime == null || (r.getTotalTime() != null && r.getTotalTime() <= totalTime))
                .filter(r -> {
                    if (calories == null || r.getNutrients() == null) return true;
                    try {
                        String calStr = r.getNutrients()
                                .replaceAll("[^0-9]", ""); // remove units like "kcal"
                        int calVal = Integer.parseInt(calStr);
                        if (calories.startsWith("<=")) return calVal <= Integer.parseInt(calories.substring(2));
                        if (calories.startsWith(">=")) return calVal >= Integer.parseInt(calories.substring(2));
                        if (calories.startsWith("<")) return calVal < Integer.parseInt(calories.substring(1));
                        if (calories.startsWith(">")) return calVal > Integer.parseInt(calories.substring(1));
                        return calVal == Integer.parseInt(calories);
                    } catch (Exception e) {
                        return true;
                    }
                })
                .collect(Collectors.toList());

        // Pagination logic (manual since this is a List)
        int start = (page - 1) * limit;
        int end = Math.min(start + limit, filtered.size());
        List<Recipe> pagedList = (start <= end) ? filtered.subList(start, end) : List.of();

        return new PageImpl<>(pagedList, PageRequest.of(page - 1, limit), filtered.size());
    }
}

