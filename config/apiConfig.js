import dotenv from 'dotenv';

dotenv.config();

export const baseURL = process.env.BASE_URL;

export const apiHeaders = {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": process.env.API_VERSION,
    "Content-Type": "application/json"
};