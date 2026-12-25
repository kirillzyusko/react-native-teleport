/* global scale, http */
// The snapshot engine passes the value to `adb`, a flow can't run it itself.
const response = http.post("http://localhost:3000/font-scale", {
  body: JSON.stringify({ scale: scale }),
});

if (!response.ok) {
  throw new Error("Font scale " + scale + " is not set: " + response.body);
}
