import { Router } from "express";
import { SignatureController } from "../controllers/signature.controller";

export class SignatureRoutes {
  public router: Router = Router();
  private controller = new SignatureController();

  constructor() {
    this.register();
  }

  private register(): void {
    // POST /api/signature/software  → jwsSoftwareSignature
    this.router.post("/software", (req, res) => this.controller.signSoftware(req, res));

    // POST /api/signature/document  → jwsDocumentSignature
    this.router.post("/document", (req, res) => this.controller.signDocument(req, res));

    // POST /api/signature/request   → jwsSignature
    this.router.post("/request", (req, res) => this.controller.signRequest(req, res));
  }
}
