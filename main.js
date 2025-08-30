// Key (16 byte untuk AES-128)
const key = CryptoJS.lib.WordArray.create(new Uint8Array([0x2b, 0x7e, 0x15, 0x16, 0x28, 0xae, 0xd2, 0xa6, 0xab, 0xf7, 0x15, 0x88, 0x09, 0xcf, 0x4f, 0x3c]));

// IV (16 byte)
const iv = CryptoJS.lib.WordArray.create(new Uint8Array([0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f]));

// ========= ENKRIPSI =========
let plaintext = "Hello ESP32";
let encrypted = CryptoJS.AES.encrypt(
  CryptoJS.enc.Utf8.parse(plaintext), // pastikan dalam format WordArray
  key,
  { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
);

let ciphertextBase64 = encrypted.ciphertext.toString(CryptoJS.enc.Base64);
console.log("PLAINTEXT:", plaintext);
console.log("ENCRYPTED (Base64):", ciphertextBase64);

// ========= DEKRIPSI =========
let decrypted = CryptoJS.AES.decrypt({ ciphertext: CryptoJS.enc.Base64.parse(ciphertextBase64) }, key, { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 });

let decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
console.log("DECRYPTED:", decryptedText);
