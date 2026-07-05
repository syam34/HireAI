
# Architecture Design

## High-Level Architecture

                   React (Vite + TypeScript)
                            │
                     Axios (HTTPS)
                            │
                    Express REST API
                            │
 ┌──────────────────────────┼──────────────────────────┐
 │                          │                          │
Auth Module             Business Modules          AI Module
 │                          │                          │
 └──────────────────────────┼──────────────────────────┘
                            │
                    Service Layer
                            │
                  Repository Layer
                            │
                       MongoDB Atlas

        Cloudinary              OpenAI API
             │                      │
      Resume Storage        Resume Analysis
                            Mock Interview

## Backend Architecture

Route
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
Database

## Frontend Architecture

Pages
   ↓
Layouts
   ↓
Components
   ↓
Hooks
   ↓
API Layer (Axios)

## Authentication Flow

Login
   ↓
Validate Credentials
   ↓
Generate Access Token
   ↓
Generate Refresh Token
   ↓
Store Refresh Token (DB)
   ↓
Return Tokens

### Protected requests:

Request
   ↓
JWT Middleware
   ↓
Role Middleware
   ↓
Controller

## AI Flow

Resume Upload
      ↓
Cloudinary
      ↓
Extract Text
      ↓
LLM API
      ↓
ATS Score
Suggestions
Keywords
Summary
      ↓
Save Report

## File Upload Flow

Browser
   ↓
Multer
   ↓
Cloudinary
   ↓
MongoDB (URL + Metadata)

## Deployment

Frontend → Vercel

Backend → Render

Database → MongoDB Atlas

Images → Cloudinary

