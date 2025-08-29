// key & iv HARUS sama dengan yang dipakai di ESP32
const key = CryptoJS.lib.WordArray.create(new Uint8Array([
  0x2B, 0x7E, 0x15, 0x16, 
  0x28, 0xAE, 0xD2, 0xA6,
  0xAB, 0xF7, 0x15, 0x88, 
  0x09, 0xCF, 0x4F, 0x3C
]));

const iv = CryptoJS.lib.WordArray.create(new Uint8Array([
  0x00, 0x01, 0x02, 0x03,
  0x04, 0x05, 0x06, 0x07,
  0x08, 0x09, 0x0A, 0x0B,
  0x0C, 0x0D, 0x0E, 0x0F
]));

// contoh ciphertext dari ESP32
let ciphertext = "fRwVPsh9cs6/l319+wIR3Q==";

let decrypted = CryptoJS.AES.decrypt(
  { ciphertext: CryptoJS.enc.Base64.parse(ciphertext) }, 
  key, 
  { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
);

// ini plaintext sebenarnya
let plaintext = decrypted.toString(CryptoJS.enc.Utf8);

console.log(CryptoJS.enc.Base64.parse(ciphertext).sigBytes);
console.log("PLAINTEXT:", plaintext);
