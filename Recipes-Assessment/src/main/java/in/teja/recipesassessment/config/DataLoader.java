package in.teja.recipesassessment.config;

import com.fasterxml.jackson.core.json.JsonReadFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import in.teja.recipesassessment.entity.Recipe;
import in.teja.recipesassessment.repository.RecipeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.io.InputStream;

@Component
public class DataLoader implements CommandLineRunner {

    private final RecipeRepository recipeRepo;

    public DataLoader(RecipeRepository recipeRepo) {
        this.recipeRepo = recipeRepo;
    }

    @Override
    public void run(String... args) throws Exception {
        if (recipeRepo.count() > 0) {
            return; 
        }

        ObjectMapper mapper = new ObjectMapper();
        // Allow NaN, Infinity etc. 
        mapper.configure(JsonReadFeature.ALLOW_NON_NUMERIC_NUMBERS.mappedFeature(), true);

        // Load the JSON file from resources
        InputStream inputStream = getClass().getResourceAsStream("/US_recipes.json");
        JsonNode root = mapper.readTree(inputStream);

        for (JsonNode node : root) {
            Recipe r = new Recipe();
            r.setCuisine(getText(node, "cuisine"));
            r.setTitle(getText(node, "title"));

            r.setRating(safeDouble(node.get("rating")));
            r.setPrepTime(safeInt(node.get("prep_time")));
            r.setCookTime(safeInt(node.get("cook_time")));
            r.setTotalTime(safeInt(node.get("total_time")));

            r.setDescription(getText(node, "description"));
            r.setNutrients(node.has("nutrients") ? node.get("nutrients").toString() : null);
            r.setServes(getText(node, "serves"));

            recipeRepo.save(r);
        }
    }

    // --- Helpers ---
    private String getText(JsonNode node, String field) {
        return (node != null && node.has(field) && !node.get(field).isNull())
                ? node.get(field).asText()
                : null;
    }

    private Double safeDouble(JsonNode node) {
        if (node == null || node.isNull()) return null;
        String val = node.asText();
        if ("NaN".equalsIgnoreCase(val) || val.isEmpty()) return null;
        try {
            return node.asDouble();
        } catch (Exception e) {
            return null;
        }
    }

    private Integer safeInt(JsonNode node) {
        if (node == null || node.isNull()) return null;
        String val = node.asText();
        if ("NaN".equalsIgnoreCase(val) || val.isEmpty()) return null;
        try {
            return node.asInt();
        } catch (Exception e) {
            return null;
        }
    }
}
