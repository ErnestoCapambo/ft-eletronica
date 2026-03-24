import "dotenv/config";
import express, { Application } from "express";
import { SignatureRoutes } from "../routes/signature.routes";

export class App {
  public app: Application = express();

  constructor() {
    this.middlewares();
    this.routes();
  }

  private middlewares(): void {
    this.app.use(express.json());
  }

  private routes(): void {
    this.app.use("/api/signature", new SignatureRoutes().router);
  }
}
