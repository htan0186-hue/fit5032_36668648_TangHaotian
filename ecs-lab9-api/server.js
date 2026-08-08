const cors = require("cors");
const express = require("express");
const { ProxyAgent, setGlobalDispatcher } = require("undici");

const app = express();

const PORT = Number(process.env.PORT || 3009);
const FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID || "week7-tanghaotian";
const FIREBASE_API_KEY =
  process.env.FIREBASE_API_KEY || "AIzaSyAoNri9CPEcewvmEIX2DPC-uHEMdmETO3E";
const proxyUrl =
  process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.ALL_PROXY || "";

if (proxyUrl) {
  setGlobalDispatcher(new ProxyAgent(proxyUrl));
}

const firestoreBaseUrl = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents`;

app.use(cors({ origin: true }));
app.use(express.json());

const fetchBooks = async () => {
  const response = await fetch(`${firestoreBaseUrl}/books?key=${FIREBASE_API_KEY}`);

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Firestore REST request failed: ${response.status} ${text}`);
  }

  const data = await response.json();

  return (data.documents || []).map((document) => {
    const fields = document.fields || {};
    const pathParts = document.name.split("/");

    return {
      id: pathParts[pathParts.length - 1],
      isbn: Number(fields.isbn?.integerValue || fields.isbn?.doubleValue || 0),
      name: fields.name?.stringValue || "Untitled book",
    };
  });
};

app.get("/", (req, res) => {
  res.json({
    service: "FIT5032 Lab 9 ECS API",
    endpoints: ["/countBooks", "/booksForSale"],
  });
});

app.get("/countBooks", async (req, res) => {
  try {
    const books = await fetchBooks();

    res.json({
      count: books.length,
      message: `Total number of books: ${books.length}`,
    });
  } catch (error) {
    console.error("countBooks error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/booksForSale", async (req, res) => {
  try {
    const books = await fetchBooks();
    const booksForSale = books
      .sort((first, second) => first.isbn - second.isbn)
      .slice(0, 10)
      .map((book) => ({
        ...book,
        salePrice: Number((9.99 + (book.isbn % 7) * 2.5).toFixed(2)),
        stockStatus: book.isbn % 2 === 0 ? "In stock" : "Limited stock",
      }));

    res.json({
      total: booksForSale.length,
      books: booksForSale,
    });
  } catch (error) {
    console.error("booksForSale error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`FIT5032 Lab 9 ECS API running on port ${PORT}`);
});
