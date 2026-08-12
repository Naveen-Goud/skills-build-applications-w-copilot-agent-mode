export const PORT = Number(process.env.PORT || 8000);
export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
export const codespaceName = process.env.CODESPACE_NAME;
export const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
