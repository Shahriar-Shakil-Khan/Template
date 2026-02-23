import CryptoJS from "crypto-js";

export function decryptToken(token) {
  try {
    const [ivBase64, encryptedBase64] = decodeURIComponent(token).split(":");
    const iv = CryptoJS.enc.Base64.parse(ivBase64);
    const encrypted = CryptoJS.enc.Base64.parse(encryptedBase64);
    const key = CryptoJS.enc.Utf8.parse("NZTech^%$#21".padEnd(32, " "));

    const decrypted = CryptoJS.AES.decrypt(
      { ciphertext: encrypted },
      key,
      { iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
    );

    const json = decrypted.toString(CryptoJS.enc.Utf8);
    return JSON.parse(json);
  } catch (err) {
    console.error("Decryption failed:", err);
    return null;
  }
}