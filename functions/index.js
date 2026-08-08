const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors")({ origin: true });

admin.initializeApp();

const db = admin.firestore();

exports.countBooks = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      const snapshot = await db.collection("books").get();

      res.status(200).json({
        count: snapshot.size,
        message: `Total number of books: ${snapshot.size}`,
      });
    } catch (error) {
      console.error("countBooks error:", error);
      res.status(500).json({
        error: error.message,
      });
    }
  });
});

exports.booksForSale = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      const snapshot = await db.collection("books").orderBy("isbn", "asc").limit(10).get();
      const books = snapshot.docs.map((doc) => {
        const data = doc.data();
        const isbn = Number(data.isbn || 0);

        return {
          id: doc.id,
          isbn,
          name: data.name || "Untitled book",
          salePrice: Number((9.99 + (isbn % 7) * 2.5).toFixed(2)),
          stockStatus: isbn % 2 === 0 ? "In stock" : "Limited stock",
        };
      });

      res.status(200).json({
        total: books.length,
        books,
      });
    } catch (error) {
      console.error("booksForSale error:", error);
      res.status(500).json({
        error: error.message,
      });
    }
  });
});
