import { Request, Response } from "express";
import {
  signSoftware,
  signDocument,
  signRequest,
  SoftwareSignaturePayload,
  DocumentSignaturePayload,
  RequestSignaturePayload,
} from "../services/signature.service";

export class SignatureController {
  signSoftware(req: Request, res: Response): void {
    try {
      const payload = req.body as SoftwareSignaturePayload;
      const jws = signSoftware(payload);
      res.json({ jwsSoftwareSignature: jws });
    } catch (err: unknown) {
      res.status(500).json({ error: (err as Error).message });
    }
  }

  signDocument(req: Request, res: Response): void {
    try {
      const payload = req.body as DocumentSignaturePayload;
      const jws = signDocument(payload);
      res.json({ jwsDocumentSignature: jws });
    } catch (err: unknown) {
      res.status(500).json({ error: (err as Error).message });
    }
  }

  signRequest(req: Request, res: Response): void {
    try {
      const payload = req.body as RequestSignaturePayload;
      const jws = signRequest(payload);
      res.json({ jwsSignature: jws });
    } catch (err: unknown) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
}
