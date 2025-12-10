import multer from "multer"
import path from "path"

// Configure storage
const storage = multer.diskStorage({
  destination: "./public/uploads", // files public/uploads me save hongi
  filename: (_req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  },
})

export const upload = multer({ storage })

// Run multer manually
export const runMulter = (req: any, middleware: any) => {
  return new Promise((resolve, reject) => {
    middleware(req, {} as any, (result: any) => {
      if (result instanceof Error) {
        return reject(result)
      }
      resolve(result)
    })
  })
}
