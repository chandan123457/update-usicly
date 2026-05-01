import cors from "cors";
import dotenv from "dotenv";
import express, { Request, Response } from "express";

dotenv.config();

interface ContactRequestBody {
  fullName: string;
  email: string;
  phone?: string;
  message: string;
}

interface NewsletterRequestBody {
  email: string;
}

const app = express();
const port = Number(process.env.PORT ?? 4000);
const frontendOrigin = process.env.FRONTEND_ORIGIN ?? "http://localhost:5173";

app.use(cors({ origin: frontendOrigin }));
app.use(express.json());

app.get("/api/health", (_request: Request, response: Response) => {
  response.status(200).json({
    status: "ok",
    service: "usicly-api",
    timestamp: new Date().toISOString(),
  });
});

app.post(
  "/api/contact",
  (request: Request<unknown, unknown, ContactRequestBody>, response: Response) => {
    const { fullName, email, message, phone } = request.body;

    if (!fullName || !email || !message) {
      response.status(400).json({
        error: "fullName, email, and message are required.",
      });
      return;
    }

    response.status(201).json({
      message: "Contact request accepted.",
      lead: {
        fullName,
        email,
        phone: phone ?? "",
      },
    });
  },
);

app.post(
  "/api/newsletter",
  (request: Request<unknown, unknown, NewsletterRequestBody>, response: Response) => {
    const { email } = request.body;

    if (!email) {
      response.status(400).json({
        error: "email is required.",
      });
      return;
    }

    response.status(202).json({
      message: "Newsletter signup accepted.",
      email,
    });
  },
);

app.listen(port, () => {
  console.log(`Usicly backend listening on http://localhost:${port}`);
});
