import express from "express";
import cors from "cors";
import qr from "qr-image";
import { Buffer } from "buffer";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  try {
    const qr_svg = qr.imageSync(url, { type: "png" });
    const qrBase64 = Buffer.from(qr_svg).toString("base64");
    res.json({ qrCodeUrl: `data:image/png;base64,${qrBase64}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate QR code" });
  }
});

const port = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.send("Welcome to the QR Code Generator Backend!");
});

app.listen(port, () => console.log(`Server running on port ${port}`));
