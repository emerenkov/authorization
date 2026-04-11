import http from "http";
import { connectDB, pool } from "./config/db.js";

// async function main() {
//   const res = await pool.query("SELECT NOW()");
//   console.log("DB connected:", res.rows[0].now);
// }
// main().catch(console.error);

const server = http.createServer(
  (req: http.IncomingMessage, res: http.ServerResponse) => {
    res.writeHead(200, { "Content-Type": "application/json" });

    if (req.method === "POST" && req.url === "/role") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });
      req.on("end", () => {
        try {
          console.log(JSON.parse(body));
        } catch (e) {
          console.error("Invalid JSON:", body);
        }
      });

      res.end(JSON.stringify({ message: "hi" }));
    }

    // res.end(JSON.stringify({ message: "hell" }));
  },
);

// server.on("r", (req, res) => {
//   return res("hell");
// });

server.listen(8000, async () => {
  await connectDB();
  console.log("Server created PORT 8000");
});
