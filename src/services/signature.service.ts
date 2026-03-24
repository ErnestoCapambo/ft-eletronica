import jwt from "jsonwebtoken";
import fs from "fs";

// Payloads conforme documentação do portal do parceiro (MINFIN Angola)

export interface SoftwareSignaturePayload {
  productId: string;
  productVersion: string;
  softwareValidationNumber: string;
}

export interface DocumentTotals {
  taxPayable: number;
  netTotal: number;
  grossTotal: number;
}

export interface DocumentSignaturePayload {
  documentNo: string;
  taxRegistrationNumber: string;
  documentType: string;
  documentDate: string;
  customerTaxID: string;
  customerCountry: string;
  companyName: string;
  documentTotals: DocumentTotals;
}

export interface RequestSignaturePayload {
  taxRegistrationNumber: string;
  requestID: string;
  [key: string]: unknown; // payload pode variar por requisição
}


function loadPrivateKey(): string {
  const keyPath = process.env.PRIVATE_KEY_PATH;
  const keyInline = process.env.PRIVATE_KEY;

  if (keyInline) return keyInline.replace(/\\n/g, "\n");
  if (keyPath) return fs.readFileSync(keyPath, "utf8");

  throw new Error("Chave privada não configurada. Defina PRIVATE_KEY_PATH ou PRIVATE_KEY no .env");
}


function toCanonicalJSON(payload: object): string {
  return JSON.stringify(payload);
}

/**
 * Gera um JWS (RS256) a partir de qualquer payload.
 * Cabeçalho: { alg: "RS256", typ: "JWT" }
 */
function sign(payload: object): string {
  const privateKey = loadPrivateKey();
  const canonical = toCanonicalJSON(payload);
  const parsed = JSON.parse(canonical);

  return jwt.sign(parsed, privateKey, {
    algorithm: "RS256",
    header: { alg: "RS256", typ: "JWT" },
  });
}

/**
 * jwsSoftwareSignature — assina os dados do software produtor.
 */
export function signSoftware(payload: SoftwareSignaturePayload): string {
  return sign(payload);
}

/**
 * jwsDocumentSignature — assina os elementos principais do documento fiscal.
 */
export function signDocument(payload: DocumentSignaturePayload): string {
  return sign(payload);
}

/**
 * jwsSignature — assina o objeto principal de cada requisição.
 */
export function signRequest(payload: RequestSignaturePayload): string {
  return sign(payload);
}
