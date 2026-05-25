import express, { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";

const app = express();

const PORT = process.env.PORT || 3000;

const logsDir = path.join(__dirname, "..", "logs");
const accessLogPath = path.join(logsDir, "access.log");

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

app.use((req: Request, res: Response, next: NextFunction) => {
  const logLine = `[${new Date().toISOString()}] ${req.ip} ${req.method} ${req.originalUrl} ${req.headers["user-agent"] || "unknown"}\n`;

  fs.appendFileSync(accessLogPath, logLine);

  next();
});

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "victim-landing",
    language: "typescript",
    timestamp: new Date().toISOString()
  });
});

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Victim landing running on http://0.0.0.0:${PORT}`);
});