# Micro Project 4: File Upload API with Image Resizing

## Goal
Create an API that accepts file uploads, stores them, and generates a thumbnail.

## Acceptance Criteria
- POST `/upload` accepts `multipart/form-data` with a single file field `file`.
- Valid file types: `image/jpeg`, `image/png` (max 2MB).
- Store originals in `uploads/original/` and thumbnails in `uploads/thumbs/` (128x128).
- Return `{ original: 'path', thumb: 'path' }`.
- Use `multer` for uploads and `sharp` for resizing.
- Generate unique filenames (e.g., `uuid.jpg`).
- Add cleanup on delete (optional stretch).
- Basic error handling (invalid type, size).

## Hints
- Use `multer`, `sharp`, `uuid`, `path`.
- Create upload directories if missing.
- Use `req.file` from multer.

## Starter
```bash
mkdir my-uploader && cd my-uploader
npm init -y
npm install express multer sharp uuid
```
