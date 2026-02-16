const Recipe = require('../models/recipe');

exports.addRecipe =async (req, res)=>{
        try {
        // יצירת מופע חדש של מתכון עם הנתונים שנשלחו ב-Body
        const newRecipe = new Recipe({
            title: req.body.title,
            ingredients: req.body.ingredients,
            instructions: req.body.instructions
        });

        // שמירה ל-MongoDB
        const savedRecipe = await newRecipe.save();
       
        res.status(201).json({
            message: "המתכון נוסף בהצלחה!",
            recipe: savedRecipe
        });
    } catch (error) {
        res.status(400).json({ message: "שגיאה בהוספת המתכון", error: error.message });
    }

}

exports.deleteRecipe = async (req, res) => {
    try {
        // אנחנו שולפים את ה-id מתוך req.body ולא מהכתובת
        const { id } = req.body; 

        if (!id) {
            return res.status(400).json({ message: "חובה לשלוח id של מתכון בתוך ה-body" });
        }

        const deletedRecipe = await Recipe.findByIdAndDelete(id);

        if (!deletedRecipe) {
            return res.status(404).json({ message: "המתכון לא נמצא" });
        }

        res.status(200).json({
            message: "המתכון נמחק בהצלחה",
            deletedRecipe
        });
    } catch (error) {
        res.status(500).json({ message: "שגיאה במחיקה", error: error.message });
    }
};
exports.updateRecipe = async (req, res) => {
    try {
        // שולפים את ה-id ואת שאר הנתונים לעדכון מה-body
        const { id, title, ingredients, instructions } = req.body;

        if (!id) {
            return res.status(400).json({ message: "חובה לשלוח id של מתכון לעדכון" });
        }

        const updatedRecipe = await Recipe.findByIdAndUpdate(
            id,
            { title, ingredients, instructions },
            { new: true, runValidators: true }
        );

        if (!updatedRecipe) {
            return res.status(404).json({ message: "לא נמצא מתכון לעדכון" });
        }

        res.status(200).json({
            message: "המתכון עודכן בהצלחה",
            recipe: updatedRecipe
        });
    } catch (error) {
        res.status(500).json({ message: "שגיאה בעדכון", error: error.message });
    }
};
