import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Helper to get Gemini Client lazily
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
      throw new Error('GEMINI_API_KEY environment variable is not configured');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares for parsing request bodies
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API: Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Endpoint: Resume Review
  app.post('/api/ai/resume-review', async (req, res) => {
    try {
      const { resumeText, targetJobTitle } = req.body;
      const ai = getGeminiClient();
      
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Review the following resume for a target job role of: "${targetJobTitle || 'Software Engineer'}".
        Provide a detailed structural score (out of 100), 3 specific strengths, 3 critical areas of improvement with concrete action items/examples, and 3-5 specific technical skills or tools to acquire next. Format in beautiful Markdown.
        
        Resume text:
        ${resumeText}`,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Error in resume-review API:', err.message);
      res.status(500).json({ error: err.message || 'Failed to review resume' });
    }
  });

  // AI Endpoint: Cover Letter Generator
  app.post('/api/ai/cover-letter', async (req, res) => {
    try {
      const { jobDetails, userProfile } = req.body;
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Generate a highly professional, engaging, and tailored cover letter based on the following job listing details and the applicant's experience profile. Format as a clean cover letter with placeholders for applicant details. Do not output conversational filler.
        
        Job Details:
        ${jobDetails}
        
        Applicant Profile:
        ${userProfile}`,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Error in cover-letter API:', err.message);
      res.status(500).json({ error: err.message || 'Failed to generate cover letter' });
    }
  });

  // AI Endpoint: Interview Preparation
  app.post('/api/ai/interview-prep', async (req, res) => {
    try {
      const { jobTitle, companyName, jobDescription } = req.body;
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Generate a structured, actionable interview preparation guide for a candidate interviewing for the role of "${jobTitle}" at "${companyName}".
        Include:
        1. 3 highly relevant behavioral questions based on the job constraints and how to structure responses (STAR format).
        2. 3 technical or design questions targeting the role with short conceptual focus areas.
        3. 3 smart, insightful questions the candidate should ask the interviewer to showcase deep product interest.
        Format in clean Markdown.
        
        Job Description:
        ${jobDescription}`,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Error in interview-prep API:', err.message);
      res.status(500).json({ error: err.message || 'Failed to generate prep material' });
    }
  });

  // AI Endpoint: Career Advice
  app.post('/api/ai/career-advice', async (req, res) => {
    try {
      const { question, userProfileSummary } = req.body;
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `As an elite corporate recruiter and career development coach, answer the following user career question. Leverage their profile summary to make the advice incredibly personalized and actionable.
        
        Question: "${question}"
        
        Applicant Profile Summary:
        ${userProfileSummary || 'Not provided'}`,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Error in career-advice API:', err.message);
      res.status(500).json({ error: err.message || 'Failed to get career advice' });
    }
  });

  // AI Endpoint: Salary Suggestions
  app.post('/api/ai/salary-suggestions', async (req, res) => {
    try {
      const { jobTitle, location } = req.body;
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Provide average salary ranges, stock option/equity estimates, bonus potential, and market demand insights for the job title "${jobTitle}" in the location "${location}". Focus on real data trends. Format in clean, high-contrast Markdown.`,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Error in salary-suggestions API:', err.message);
      res.status(500).json({ error: err.message || 'Failed to fetch salary suggestions' });
    }
  });

  // AI Endpoint: Skill Recommendations
  app.post('/api/ai/skill-recommendations', async (req, res) => {
    try {
      const { targetRole, currentSkills } = req.body;
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Evaluate the target career role "${targetRole}" against these current candidate skills: ${JSON.stringify(currentSkills)}.
        Perform a gap analysis and list the top 3 high-impact skills or certifications the candidate should prioritize to qualify for this role, explaining why they are critical. Format in elegant Markdown.`,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Error in skill-recommendations API:', err.message);
      res.status(500).json({ error: err.message || 'Failed to get skill suggestions' });
    }
  });

  // AI Endpoint: Job Match Recommendations
  app.post('/api/ai/job-match', async (req, res) => {
    try {
      const { resumeSummary, jobListings } = req.body;
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Analyze this resume summary against the list of available jobs. Rank the top 3 best matching jobs with individual match scores (e.g. 92%), brief explanations on key skill overlaps, and a short suggestion of what to highlight in their application for each. Format in beautiful Markdown.
        
        Resume Summary:
        ${resumeSummary}
        
        Job Listings:
        ${JSON.stringify(jobListings)}`,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Error in job-match API:', err.message);
      res.status(500).json({ error: err.message || 'Failed to get job matching' });
    }
  });

  // Vite Integration for Assets and Client SPA routes
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Serve index.html for all other static pages
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Job Portal Server] Running full-stack environment on port ${PORT}`);
  });
}

startServer();
