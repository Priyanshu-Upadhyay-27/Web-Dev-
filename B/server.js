import axios from "axios";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/api/products", async (request, response) => {
    try {
        const { data } = await axios.get("https://fakestoreapi.com/products");
        response.json(data);
    } catch (error) {
        console.error("Error fetching products:", error.message);
        response.status(500).json({ error: "Failed to fetch products" });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
